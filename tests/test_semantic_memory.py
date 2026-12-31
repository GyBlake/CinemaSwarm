import json
from pathlib import Path

import pytest

from semantic_memory import build_semantic_index, search_hybrid
from world_memory import build_world_index


class FakeSemanticProvider:
    model_id = "test:concept-v1"

    def embed(self, texts):
        vectors = []
        for text in texts:
            normalized = (
                text.lower().replace(".", "").replace('"', "")
                .replace(":", "").replace(",", "")
            )
            words = set(normalized.split())
            vector = [
                float(bool(words & {"guardian", "guards", "protector"})),
                float("pearl" in words),
                float(bool(words & {"passage", "route"})),
                float("aurelia" in words),
            ]
            vectors.append(vector)
        return vectors


def make_world(root: Path, world_id="semantic-world"):
    root.mkdir()
    (root / "series.txt").write_text(
        "Aurelia guards the Pearl Passage.", encoding="utf-8"
    )
    (root / "world-index.json").write_text(json.dumps({
        "schema_version": "1.0",
        "world_id": world_id,
        "title": "Semantic Test",
        "isolation": {"namespace": world_id},
        "entities": [{
            "id": "aurelia",
            "name": "Aurelia",
            "description": "Guardian of the Pearl Passage.",
        }],
    }), encoding="utf-8")


def test_builds_namespaced_semantic_index(tmp_path):
    world = tmp_path / "world"
    database = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, database)

    result = build_semantic_index(database, FakeSemanticProvider(), batch_size=1)
    assert result["world_id"] == "semantic-world"
    assert result["model_id"] == "test:concept-v1"
    assert result["records_embedded"] >= 2
    assert result["dimension"] == 4


def test_hybrid_search_recovers_semantic_match_without_lexical_match(tmp_path):
    world = tmp_path / "world"
    database = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, database)
    provider = FakeSemanticProvider()
    build_semantic_index(database, provider)

    # "protector route" does not occur verbatim in the source record.
    results = search_hybrid(database, "protector route", provider, limit=5)
    assert results
    assert results[0]["world_id"] == "semantic-world"
    assert results[0]["label"] == "Aurelia"
    assert results[0]["semantic_score"] > 0.5
    assert results[0]["source"] == "world-index.json"
    assert results[0]["certainty"]


def test_hybrid_search_combines_lexical_and_semantic_scores(tmp_path):
    world = tmp_path / "world"
    database = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, database)
    provider = FakeSemanticProvider()
    build_semantic_index(database, provider)

    results = search_hybrid(database, "Aurelia Pearl Passage", provider)
    assert results
    assert all(0 <= item["score"] <= 1 for item in results)
    assert all("lexical_score" in item and "semantic_score" in item for item in results)


def test_hybrid_search_requires_matching_provider_index(tmp_path):
    world = tmp_path / "world"
    database = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, database)

    class OtherProvider(FakeSemanticProvider):
        model_id = "test:other-model"

    with pytest.raises(ValueError, match="No semantic index"):
        search_hybrid(database, "Aurelia", OtherProvider())


def test_hybrid_search_rejects_invalid_weights(tmp_path):
    world = tmp_path / "world"
    database = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, database)
    provider = FakeSemanticProvider()
    build_semantic_index(database, provider)

    with pytest.raises(ValueError, match="weights"):
        search_hybrid(database, "Aurelia", provider, lexical_weight=0, semantic_weight=0)


def test_semantic_index_does_not_mix_worlds(tmp_path):
    world = tmp_path / "world"
    database = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, database)
    build_semantic_index(database, FakeSemanticProvider())

    with pytest.raises(ValueError, match="refusing to mix"):
        other = tmp_path / "other"
        make_world(other, world_id="different-world")
        build_world_index(other, database)



def test_rebuilding_world_index_invalidates_stale_embeddings(tmp_path):
    world = tmp_path / "world"
    database = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, database)
    provider = FakeSemanticProvider()
    build_semantic_index(database, provider)

    (world / "series.txt").write_text(
        "Aurelia now guards the Sapphire Harbor.", encoding="utf-8"
    )
    build_world_index(world, database)
    with pytest.raises(ValueError, match="No semantic index"):
        search_hybrid(database, "Aurelia", provider)


def test_embedding_provider_selection_is_explicit(monkeypatch):
    from semantic_memory import (
        OllamaEmbeddingProvider,
        OpenAIEmbeddingProvider,
        embedding_provider_from_env,
    )

    monkeypatch.delenv("CINEMASWARM_EMBEDDING_PROVIDER", raising=False)
    assert embedding_provider_from_env() is None

    monkeypatch.setenv("CINEMASWARM_EMBEDDING_PROVIDER", "ollama")
    monkeypatch.setenv("CINEMASWARM_EMBEDDING_MODEL", "nomic-embed-text")
    assert isinstance(embedding_provider_from_env(), OllamaEmbeddingProvider)

    monkeypatch.setenv("CINEMASWARM_EMBEDDING_PROVIDER", "openai")
    monkeypatch.setenv("CINEMASWARM_EMBEDDING_MODEL", "text-embedding-3-small")
    assert isinstance(embedding_provider_from_env(), OpenAIEmbeddingProvider)

    monkeypatch.setenv("CINEMASWARM_EMBEDDING_PROVIDER", "unknown")
    with pytest.raises(ValueError, match="must be"):
        embedding_provider_from_env()



def test_hybrid_search_filters_orthogonal_semantic_matches(tmp_path):
    world = tmp_path / "world"
    database = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, database)
    provider = FakeSemanticProvider()
    build_semantic_index(database, provider)

    # The fake embedding for unrelated terms is the zero vector, orthogonal
    # to every indexed record. Such a result must not pass the canon gate.
    assert search_hybrid(database, "nebula blackhole", provider) == []
