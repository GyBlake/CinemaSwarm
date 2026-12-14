import asyncio
import json
import sys
from pathlib import Path
from types import SimpleNamespace

from world_memory import build_world_index


def make_world(root: Path, world_id="world-gate-test", entity_name="Aurelia"):
    root.mkdir()
    (root / "series.txt").write_text("Aurelia guards the Pearl Passage.", encoding="utf-8")
    (root / "world-index.json").write_text(json.dumps({
        "schema_version": "1.0",
        "world_id": world_id,
        "title": "Gate Test",
        "isolation": {"namespace": world_id},
        "entities": [{"id": "a1", "name": entity_name, "description": "Guardian of the Pearl Passage."}],
        "source_documents": ["canon.md"],
    }), encoding="utf-8")


class StubRunner:
    def __init__(self, output="review complete"):
        self.calls = []
        self.output = output

    async def run(self, agent, handoff):
        self.calls.append((agent, handoff))
        return SimpleNamespace(final_output=self.output)


def install_function_tool_stub(monkeypatch):
    monkeypatch.setitem(
        sys.modules, "agents",
        SimpleNamespace(function_tool=lambda fn: fn),
    )


def test_empty_retrieval_fails_closed(tmp_path):
    from canon_gate import retrieve_gate_evidence

    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)

    result = retrieve_gate_evidence(db, "world-gate-test", "unrelated nebula")
    assert result["status"] == "BLOCKED"
    assert result["decision"] == "UNMEASURED"
    assert result["hits"] == []


def test_namespace_mismatch_fails_closed(tmp_path):
    from canon_gate import retrieve_gate_evidence

    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)

    result = retrieve_gate_evidence(db, "world-another", "Aurelia")
    assert result["status"] == "BLOCKED"
    assert "namespace" in result["reason"]


def test_missing_canon_query_fails_closed(tmp_path):
    from canon_gate import retrieve_gate_evidence

    result = retrieve_gate_evidence(tmp_path / "missing.sqlite3", "world-x", " ")
    assert result["status"] == "BLOCKED"
    assert result["decision"] == "UNMEASURED"


def test_gated_specialist_never_runs_without_hits(tmp_path, monkeypatch):
    from canon_gate import create_gated_specialist_tool

    install_function_tool_stub(monkeypatch)
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    runner = StubRunner()
    tool = create_gated_specialist_tool(
        object(), tool_name="showrunner", tool_description="story arc",
        memory_db=db, world_id="world-gate-test", runner=runner,
        gate_state={"continuity_review_complete": False},
    )

    result = json.loads(asyncio.run(tool(task="Invent a new star system", canon_query="unrelated nebula")))
    assert result["status"] == "BLOCKED"
    assert result["decision"] == "UNMEASURED"
    assert runner.calls == []


def test_gated_specialist_handoff_contains_evidence_provenance(tmp_path, monkeypatch):
    from canon_gate import create_gated_specialist_tool

    install_function_tool_stub(monkeypatch)
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    runner = StubRunner()
    tool = create_gated_specialist_tool(
        object(), tool_name="showrunner", tool_description="story arc",
        memory_db=db, world_id="world-gate-test", runner=runner,
        gate_state={"continuity_review_complete": False},
    )

    result = json.loads(asyncio.run(tool(task="Write the scene", canon_query="Aurelia Pearl Passage")))
    assert result["status"] == "PASS"
    assert result["evidence"]["hits"]
    hit = result["evidence"]["hits"][0]
    assert hit["source"]
    assert hit["certainty"]
    assert hit["record_id"].startswith("world-gate-test:")
    assert "VERIFIED CANON EVIDENCE" in runner.calls[0][1]
    assert hit["record_id"] in runner.calls[0][1]


def test_quality_control_requires_completed_continuity_review(tmp_path, monkeypatch):
    from canon_gate import create_gated_specialist_tool

    install_function_tool_stub(monkeypatch)
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    runner = StubRunner()
    state = {"continuity_review_complete": False}
    tool = create_gated_specialist_tool(
        object(), tool_name="quality_control", tool_description="final review",
        memory_db=db, world_id="world-gate-test", runner=runner, gate_state=state,
    )

    result = json.loads(asyncio.run(tool(task="Approve packet", canon_query="Aurelia")))
    assert result["status"] == "BLOCKED"
    assert runner.calls == []


def test_successful_continuity_review_unlocks_quality_control(tmp_path, monkeypatch):
    from canon_gate import create_gated_specialist_tool

    install_function_tool_stub(monkeypatch)
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    runner = StubRunner()
    state = {"continuity_review_complete": False}
    continuity = create_gated_specialist_tool(
        object(), tool_name="continuity_warden", tool_description="continuity",
        memory_db=db, world_id="world-gate-test", runner=runner, gate_state=state,
    )
    qc = create_gated_specialist_tool(
        object(), tool_name="quality_control", tool_description="final review",
        memory_db=db, world_id="world-gate-test", runner=runner, gate_state=state,
    )

    continuity_result = json.loads(asyncio.run(continuity(
        task="Audit chronology", canon_query="Aurelia Pearl Passage"
    )))
    assert continuity_result["status"] == "PASS"
    assert state["continuity_review_complete"] is True

    qc_result = json.loads(asyncio.run(qc(
        task="Final quality pass", canon_query="Aurelia Pearl Passage"
    )))
    assert qc_result["status"] == "PASS"
    assert len(runner.calls) == 2


def test_empty_continuity_output_does_not_unlock_quality_control(tmp_path, monkeypatch):
    from canon_gate import create_gated_specialist_tool

    install_function_tool_stub(monkeypatch)
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    runner = StubRunner(output="")
    state = {"continuity_review_complete": False}
    continuity = create_gated_specialist_tool(
        object(), tool_name="continuity_warden", tool_description="continuity",
        memory_db=db, world_id="world-gate-test", runner=runner, gate_state=state,
    )

    result = json.loads(asyncio.run(continuity(
        task="Audit chronology", canon_query="Aurelia Pearl Passage"
    )))
    assert result["status"] == "BLOCKED"
    assert state["continuity_review_complete"] is False


def test_later_specialist_invalidates_continuity_approval(tmp_path, monkeypatch):
    from canon_gate import create_gated_specialist_tool

    install_function_tool_stub(monkeypatch)
    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)
    runner = StubRunner()
    state = {"continuity_review_complete": False}
    continuity = create_gated_specialist_tool(
        object(), tool_name="continuity_warden", tool_description="continuity",
        memory_db=db, world_id="world-gate-test", runner=runner, gate_state=state,
    )
    showrunner = create_gated_specialist_tool(
        object(), tool_name="showrunner", tool_description="story",
        memory_db=db, world_id="world-gate-test", runner=runner, gate_state=state,
    )
    qc = create_gated_specialist_tool(
        object(), tool_name="quality_control", tool_description="final review",
        memory_db=db, world_id="world-gate-test", runner=runner, gate_state=state,
    )

    asyncio.run(continuity(task="Audit", canon_query="Aurelia Pearl Passage"))
    assert state["continuity_review_complete"] is True
    asyncio.run(showrunner(task="Revise the scene", canon_query="Aurelia Pearl Passage"))
    assert state["continuity_review_complete"] is False
    result = json.loads(asyncio.run(qc(task="Approve", canon_query="Aurelia")))
    assert result["status"] == "BLOCKED"



def test_semantic_provider_without_index_blocks_handoff(tmp_path):
    from canon_gate import retrieve_gate_evidence

    world = tmp_path / "world"
    db = tmp_path / "memory.sqlite3"
    make_world(world)
    build_world_index(world, db)

    class Provider:
        model_id = "test:missing-index"

        def embed(self, texts):
            return [[1.0, 0.0] for _ in texts]

    result = retrieve_gate_evidence(
        db, "world-gate-test", "Aurelia Pearl Passage",
        embedding_provider=Provider(),
    )
    assert result["status"] == "BLOCKED"
    assert result["decision"] == "UNMEASURED"
    assert "No semantic index" in result["reason"]
