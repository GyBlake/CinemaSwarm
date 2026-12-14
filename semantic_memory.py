"""Pluggable semantic embeddings and hybrid world-memory retrieval.

No provider is selected implicitly. Callers explicitly supply an embedding
provider, keeping local/offline and hosted configurations interchangeable.
"""
from __future__ import annotations

import json
import math
import os
import sqlite3
import urllib.request
from dataclasses import dataclass
from pathlib import Path
from typing import Protocol, Sequence


class EmbeddingProvider(Protocol):
    @property
    def model_id(self) -> str: ...

    def embed(self, texts: Sequence[str]) -> list[list[float]]: ...


def embedding_provider_from_env() -> EmbeddingProvider | None:
    """Build an explicitly configured provider; no provider is enabled by default."""
    provider = os.environ.get("CINEMASWARM_EMBEDDING_PROVIDER", "").strip().lower()
    if not provider:
        return None
    if provider == "ollama":
        model = os.environ.get("CINEMASWARM_EMBEDDING_MODEL", "nomic-embed-text")
        return OllamaEmbeddingProvider(model=model)
    if provider == "openai":
        model = os.environ.get(
            "CINEMASWARM_EMBEDDING_MODEL", "text-embedding-3-small"
        )
        return OpenAIEmbeddingProvider(model=model)
    raise ValueError(
        "CINEMASWARM_EMBEDDING_PROVIDER must be 'ollama' or 'openai'"
    )


@dataclass
class OllamaEmbeddingProvider:
    """Local Ollama embedding provider. Requires a locally running Ollama API."""

    model: str
    base_url: str = "http://127.0.0.1:11434"
    timeout: float = 60.0

    @property
    def model_id(self) -> str:
        return f"ollama:{self.model}"

    def embed(self, texts: Sequence[str]) -> list[list[float]]:
        if not texts:
            return []
        payload = json.dumps({"model": self.model, "input": list(texts)}).encode()
        request = urllib.request.Request(
            self.base_url.rstrip("/") + "/api/embed",
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(request, timeout=self.timeout) as response:
            result = json.loads(response.read().decode("utf-8"))
        return _validate_vectors(result.get("embeddings"), len(texts))


@dataclass
class OpenAIEmbeddingProvider:
    """Optional hosted provider. Requires OPENAI_API_KEY and the openai package."""

    model: str = "text-embedding-3-small"

    @property
    def model_id(self) -> str:
        return f"openai:{self.model}"

    def embed(self, texts: Sequence[str]) -> list[list[float]]:
        if not texts:
            return []
        from openai import OpenAI

        response = OpenAI().embeddings.create(model=self.model, input=list(texts))
        ordered = sorted(response.data, key=lambda item: item.index)
        return _validate_vectors([item.embedding for item in ordered], len(texts))


def _validate_vectors(value, expected_count: int) -> list[list[float]]:
    if not isinstance(value, list) or len(value) != expected_count:
        raise ValueError("Embedding provider returned an unexpected vector count")
    vectors = []
    dimension = None
    for raw in value:
        if not isinstance(raw, (list, tuple)) or not raw:
            raise ValueError("Embedding provider returned an empty or invalid vector")
        vector = [float(item) for item in raw]
        if not all(math.isfinite(item) for item in vector):
            raise ValueError("Embedding vectors must contain only finite numbers")
        if dimension is None:
            dimension = len(vector)
        elif len(vector) != dimension:
            raise ValueError("Embedding vectors must have a consistent dimension")
        vectors.append(vector)
    return vectors


def _cosine(left: Sequence[float], right: Sequence[float]) -> float:
    if len(left) != len(right):
        raise ValueError("Embedding dimensions do not match")
    left_norm = math.sqrt(sum(value * value for value in left))
    right_norm = math.sqrt(sum(value * value for value in right))
    if not left_norm or not right_norm:
        return 0.0
    return sum(a * b for a, b in zip(left, right)) / (left_norm * right_norm)


def build_semantic_index(
    database: Path, provider: EmbeddingProvider, batch_size: int = 32
) -> dict[str, object]:
    """Embed every record in one world's existing lexical index."""
    if batch_size < 1 or batch_size > 256:
        raise ValueError("Batch size must be between 1 and 256")
    if not database.is_file():
        raise FileNotFoundError(f"World memory index not found: {database}")
    with sqlite3.connect(database) as conn:
        meta = conn.execute(
            "SELECT world_id FROM world_meta WHERE singleton=1"
        ).fetchone()
        if not meta:
            raise ValueError("Database has no world namespace metadata")
        world_id = meta[0]
        records = conn.execute(
            "SELECT record_id, body FROM memory_records WHERE world_id=? ORDER BY record_id",
            (world_id,),
        ).fetchall()
    if not records:
        raise ValueError("World memory contains no records to embed")

    vectors: list[tuple[str, str, list[float]]] = []
    dimension = None
    for start in range(0, len(records), batch_size):
        batch = records[start:start + batch_size]
        embedded = _validate_vectors(
            provider.embed([row[1] for row in batch]), len(batch)
        )
        if dimension is None:
            dimension = len(embedded[0])
        if any(len(vector) != dimension for vector in embedded):
            raise ValueError("Embedding provider changed vector dimensions between batches")
        vectors.extend(
            (row[0], world_id, vector) for row, vector in zip(batch, embedded)
        )

    with sqlite3.connect(database) as conn:
        conn.executescript("""
            CREATE TABLE IF NOT EXISTS memory_vectors (
                record_id TEXT NOT NULL,
                world_id TEXT NOT NULL,
                model_id TEXT NOT NULL,
                dimension INTEGER NOT NULL,
                vector_json TEXT NOT NULL,
                PRIMARY KEY(record_id, model_id)
            );
        """)
        conn.execute(
            "DELETE FROM memory_vectors WHERE world_id=? AND model_id=?",
            (world_id, provider.model_id),
        )
        conn.executemany(
            """INSERT INTO memory_vectors
               (record_id,world_id,model_id,dimension,vector_json)
               VALUES(?,?,?,?,?)""",
            [
                (record_id, namespace, provider.model_id, dimension,
                 json.dumps(vector, separators=(",", ":")))
                for record_id, namespace, vector in vectors
            ],
        )
    return {
        "world_id": world_id,
        "model_id": provider.model_id,
        "records_embedded": len(vectors),
        "dimension": dimension,
    }


def search_hybrid(
    database: Path,
    query: str,
    provider: EmbeddingProvider,
    limit: int = 8,
    lexical_weight: float = 0.5,
    semantic_weight: float = 0.5,
    min_score: float = 0.30,
) -> list[dict[str, object]]:
    """Rank one world's records using normalized lexical and cosine scores."""
    if not query or not query.strip():
        raise ValueError("Search query cannot be empty")
    if limit < 1 or limit > 50:
        raise ValueError("Search limit must be between 1 and 50")
    if lexical_weight < 0 or semantic_weight < 0 or lexical_weight + semantic_weight <= 0:
        raise ValueError("Hybrid weights must be non-negative and have a positive sum")
    if not 0.0 <= min_score <= 1.0:
        raise ValueError("Minimum hybrid score must be between 0 and 1")
    total_weight = lexical_weight + semantic_weight
    lexical_weight /= total_weight
    semantic_weight /= total_weight

    from world_memory import search_world

    query_vector = _validate_vectors(provider.embed([query]), 1)[0]
    with sqlite3.connect(database) as conn:
        meta = conn.execute(
            "SELECT world_id FROM world_meta WHERE singleton=1"
        ).fetchone()
        if not meta:
            raise ValueError("Database has no world namespace metadata")
        world_id = meta[0]
        vector_table = conn.execute(
            "SELECT 1 FROM sqlite_master WHERE type='table' AND name='memory_vectors'"
        ).fetchone()
        if not vector_table:
            raise ValueError(
                f"No semantic index for model {provider.model_id!r} in world {world_id!r}"
            )
        rows = conn.execute(
            """SELECT r.record_id,r.kind,r.label,r.body,r.source,r.certainty,
                      v.dimension,v.vector_json
               FROM memory_vectors v
               JOIN memory_records r ON r.record_id=v.record_id
               WHERE v.world_id=? AND r.world_id=? AND v.model_id=?""",
            (world_id, world_id, provider.model_id),
        ).fetchall()
    if not rows:
        raise ValueError(
            f"No semantic index for model {provider.model_id!r} in world {world_id!r}"
        )

    lexical_hits = search_world(database, query, limit=50)
    lexical_ranks = {hit["record_id"]: rank for rank, hit in enumerate(lexical_hits, 1)}
    max_lexical = max((1.0 / rank for rank in lexical_ranks.values()), default=1.0)

    ranked = []
    for row in rows:
        record_id, kind, label, body, source, certainty, dimension, vector_json = row
        vector = json.loads(vector_json)
        if len(query_vector) != dimension or len(vector) != dimension:
            raise ValueError("Query embedding dimension does not match indexed vectors")
        cosine = _cosine(query_vector, vector)
        semantic_score = max(0.0, min(1.0, (cosine + 1.0) / 2.0))
        lexical_score = (1.0 / lexical_ranks[record_id]) / max_lexical if record_id in lexical_ranks else 0.0
        score = lexical_weight * lexical_score + semantic_weight * semantic_score
        ranked.append({
            "record_id": record_id,
            "world_id": world_id,
            "kind": kind,
            "label": label,
            "body": body,
            "source": source,
            "certainty": certainty,
            "score": score,
            "lexical_score": lexical_score,
            "semantic_score": semantic_score,
            "model_id": provider.model_id,
        })
    # Do not turn a merely available vector into evidence. Orthogonal vectors
    # score 0.25 with the default weights and are filtered out; this lets the
    # caller's fail-closed gate distinguish no meaningful match from a result.
    ranked = [item for item in ranked if item["score"] >= min_score]
    ranked.sort(key=lambda item: (-item["score"], item["record_id"]))
    return ranked[:limit]
