import json
from pathlib import Path

import pytest

from cinema_swarm import build_request, load_world_context


def write_world(root: Path, *, world_id="world-example", namespace=None):
    root.mkdir()
    (root / "series.txt").write_text("Series Title: Example\n", encoding="utf-8")
    index = {
        "world_id": world_id,
        "isolation": {"namespace": namespace if namespace is not None else world_id},
        "canon_locks": ["Do not resolve this lock."],
    }
    (root / "world-index.json").write_text(json.dumps(index), encoding="utf-8")


def test_load_world_context_reads_brief_and_structured_index(tmp_path):
    world = tmp_path / "example"
    write_world(world)
    brief, context = load_world_context(world)
    assert "Series Title: Example" in brief
    assert '"world_id": "world-example"' in context
    assert "Do not resolve this lock." in context


def test_load_world_context_rejects_namespace_mismatch(tmp_path):
    world = tmp_path / "example"
    write_world(world, namespace="world-other")
    with pytest.raises(ValueError, match="namespace must match"):
        load_world_context(world)


def test_load_world_context_requires_both_files(tmp_path):
    world = tmp_path / "example"
    world.mkdir()
    (world / "series.txt").write_text("brief", encoding="utf-8")
    with pytest.raises(FileNotFoundError):
        load_world_context(world)


def test_build_request_mounts_world_context_and_isolation_rules():
    request = build_request("A world brief", '{"world_id":"world-example"}')
    assert "STRUCTURED WORLD CONTEXT" in request
    assert "world_id" in request
    assert "isolation boundaries" in request
    assert "canon locks as unresolved" in request


def test_build_request_remains_backward_compatible():
    request = build_request("A world brief")
    assert "SERIES BRIEF:" in request
    assert "STRUCTURED WORLD CONTEXT" not in request



def test_memory_database_path_is_optional_for_world_scoped_defaults():
    from cinema_swarm import parse_args

    args = parse_args(["--world", "seeds/example", "--dry-run"])
    assert args.memory_db is None
