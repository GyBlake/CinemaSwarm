import json
import sqlite3
from pathlib import Path

import pytest

from world_memory import build_world_index, search_world


def make_world(root: Path, world_id="world-memory-test"):
    root.mkdir()
    (root / "series.txt").write_text("A sovereign dreams of the Valley.", encoding="utf-8")
    data = {
        "schema_version": "1.0",
        "world_id": world_id,
        "title": "Memory Test",
        "isolation": {"namespace": world_id},
        "premise": "A fragmented signal seeks continuity.",
        "entities": [
            {"id": "d7", "name": "D-7", "type": "companion", "description": "A Circuit-bearer."}
        ],
        "glossary": [{"term": "MNPP", "meaning": "Master Network Power Port."}],
        "canon_locks": ["Do not identify D-7 with the sovereign."],
        "source_documents": ["storymap.md"],
    }
    (root / "world-index.json").write_text(json.dumps(data), encoding="utf-8")


def test_build_and_search_world_memory(tmp_path):
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    result = build_world_index(world, db)
    assert result["world_id"] == "world-memory-test"
    assert result["records"] >= 6

    hits = search_world(db, "Circuit-bearer")
    assert hits
    assert hits[0]["world_id"] == "world-memory-test"
    assert hits[0]["kind"] == "entities"
    assert hits[0]["label"] == "D-7"


def test_search_returns_source_inventory_and_canon_locks(tmp_path):
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)

    lock_hits = search_world(db, "sovereign")
    assert any(hit["kind"] == "canon_locks" for hit in lock_hits)
    source_hits = search_world(db, "storymap")
    assert any(hit["kind"] == "source_document" for hit in source_hits)


def test_database_refuses_to_mix_world_namespaces(tmp_path):
    world_a = tmp_path / "a"
    world_b = tmp_path / "b"
    db = tmp_path / "memory.sqlite3"
    make_world(world_a, "world-a")
    make_world(world_b, "world-b")
    build_world_index(world_a, db)
    with pytest.raises(ValueError, match="refusing to mix"):
        build_world_index(world_b, db)


def test_search_validates_query_and_limit(tmp_path):
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    with pytest.raises(ValueError, match="cannot be empty"):
        search_world(db, "  ")
    with pytest.raises(ValueError, match="between 1 and 50"):
        search_world(db, "D-7", limit=100)


def test_database_records_are_scoped_to_one_world(tmp_path):
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    with sqlite3.connect(db) as conn:
        world_id = conn.execute("SELECT world_id FROM world_meta").fetchone()[0]
        distinct = conn.execute("SELECT DISTINCT world_id FROM memory_records").fetchall()
    assert world_id == "world-memory-test"
    assert distinct == [("world-memory-test",)]



def test_orchestrator_retrieval_tool_is_pinned_and_returns_provenance(tmp_path, monkeypatch):
    import sys
    from types import SimpleNamespace

    from cinema_swarm import create_world_retrieval_tool

    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)

    # Isolate the test from the optional provider SDK while exercising the
    # exact retrieval callable that the SDK decorator wraps in production.
    monkeypatch.setitem(sys.modules, "agents", SimpleNamespace(function_tool=lambda fn: fn))
    retrieve = create_world_retrieval_tool(db, "world-memory-test")
    payload = json.loads(retrieve("Circuit-bearer"))
    assert payload["world_id"] == "world-memory-test"
    assert payload["hits"][0]["source"] == "world-index.json"
    assert payload["hits"][0]["certainty"]
    assert payload["hits"][0]["record_id"].startswith("world-memory-test:")


def test_orchestrator_retrieval_tool_rejects_wrong_database_namespace(tmp_path, monkeypatch):
    import sys
    from types import SimpleNamespace

    from cinema_swarm import create_world_retrieval_tool

    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    monkeypatch.setitem(sys.modules, "agents", SimpleNamespace(function_tool=lambda fn: fn))
    retrieve = create_world_retrieval_tool(db, "world-other")
    with pytest.raises(ValueError, match="namespace does not match"):
        retrieve("Circuit-bearer")
