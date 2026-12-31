import hashlib
import json
from pathlib import Path

import pytest

from production_governance import (
    STAGES,
    WORLD_DOMAINS,
    audit_world_package,
    initialize_production,
    production_status,
    record_stage_receipt,
    _validate_scope_coverage,
)


def complete_domain(name, rule):
    if rule["kind"] == "text":
        return {
            "status": "approved",
            "approval": "creator",
            "content": (f"{name} established in this world with specific causes, constraints, " 
                        "consequences, historical context, and distinct relationships. " * 8),
        }
    return {
        "status": "approved",
        "approval": "creator",
        "content": [
            f"{name} entry {i} defines a distinct institution, place, practice, or mechanism "
            "with concrete consequences and relationships."
            for i in range(rule["minimum"])
        ],
    }


def write_world(root: Path, *, complete=True):
    root.mkdir(parents=True)
    (root / "series.txt").write_text("A sufficiently clear original world seed.\n", encoding="utf-8")
    (root / "source-map.md").write_text(
        "# Source map\n\nCreator-authored seed is the initial authority.\n", encoding="utf-8"
    )
    genesis = {
        name: complete_domain(name, rule) if complete else {
            "status": "unmeasured", "approval": None, "content": None
        }
        for name, rule in WORLD_DOMAINS.items()
    }
    index = {
        "world_id": "world-example",
        "multiverse_role": "member_world",
        "isolation": {"namespace": "world-example", "shares_only": "CinemaSwarm production infrastructure"},
        "canon_locks": [],
        "genesis": genesis,
    }
    (root / "world-index.json").write_text(json.dumps(index), encoding="utf-8")


def test_world_genesis_requires_every_approved_domain(tmp_path):
    world = tmp_path / "world"
    write_world(world, complete=False)
    report = audit_world_package(world)
    assert report["status"] == "FAIL"
    assert len(report["domains"]) == len(WORLD_DOMAINS)
    assert all(item["status"] == "FAIL" for item in report["domains"].values())


def test_world_genesis_passes_only_with_creator_approved_substantive_content(tmp_path):
    world = tmp_path / "world"
    write_world(world)
    report = audit_world_package(world)
    assert report["status"] == "PASS"
    assert all(item["status"] == "PASS" for item in report["domains"].values())


def test_world_namespace_mismatch_blocks_genesis(tmp_path):
    world = tmp_path / "world"
    write_world(world)
    path = world / "world-index.json"
    index = json.loads(path.read_text())
    index["isolation"]["namespace"] = "world-other"
    path.write_text(json.dumps(index))
    assert audit_world_package(world)["status"] == "FAIL"


def test_initialize_production_requires_three_seasons_and_60_to_120_episodes(tmp_path):
    world = tmp_path / "world"
    write_world(world)
    with pytest.raises(ValueError, match="exactly 3"):
        initialize_production(tmp_path / "project", world, seasons=2)
    with pytest.raises(ValueError, match="between 60 and 120"):
        initialize_production(tmp_path / "project", world, episodes_per_season=59)


def test_initialize_production_creates_full_resumable_ledger_without_claiming_completion(tmp_path):
    world = tmp_path / "world"
    write_world(world, complete=False)
    result = initialize_production(tmp_path / "project", world, episodes_per_season=60)
    state = result["state"]
    assert state["target"]["total_episodes"] == 180
    assert len(state["episodes"]) == 180
    assert state["stages"][STAGES[0]]["status"] == "PENDING"
    assert all(state["stages"][stage]["status"] == "BLOCKED" for stage in STAGES[1:])
    assert state["fulfillment"]["status"] == "NOT_FULFILLED"


def test_stage_receipt_cannot_skip_prerequisite(tmp_path):
    world = tmp_path / "world"
    write_world(world)
    project = tmp_path / "project"
    initialize_production(project, world)
    receipt = tmp_path / "receipt.json"
    receipt.write_text(json.dumps({
        "stage_id": "WORLD_GENESIS",
        "status": "PASS",
        "verified_by": "test",
        "checks": [{"id": "all", "status": "PASS"}],
        "artifacts": [{"path": "evidence.md", "sha256": "bad"}],
        "world_dir": str(world),
    }))
    (project / "evidence.md").write_text("evidence")
    with pytest.raises(PermissionError, match="prerequisite WORLD_SEED"):
        record_stage_receipt(project, receipt)


def test_stage_receipt_requires_real_artifact_hash_and_advances_one_gate(tmp_path):
    world = tmp_path / "world"
    write_world(world)
    project = tmp_path / "project"
    initialize_production(project, world)
    artifact = project / "seed-evidence.md"
    artifact.write_text("Creator-approved seed intake evidence.\n", encoding="utf-8")
    receipt = tmp_path / "seed-receipt.json"
    receipt.write_text(json.dumps({
        "stage_id": "WORLD_SEED",
        "world_dir": str(world),
        "status": "PASS",
        "verified_by": "Creator",
        "checks": [{"id": "seed-package", "status": "PASS"}],
        "artifacts": [{
            "path": "seed-evidence.md",
            "sha256": hashlib.sha256(artifact.read_bytes()).hexdigest(),
        }],
    }))
    status = record_stage_receipt(project, receipt)
    assert status["completed_stages"] == ["WORLD_SEED"]
    assert status["next_stage"] == "WORLD_GENESIS"


def test_stage_receipt_rejects_hash_mismatch(tmp_path):
    world = tmp_path / "world"
    write_world(world)
    project = tmp_path / "project"
    initialize_production(project, world)
    artifact = project / "seed-evidence.md"
    artifact.write_text("evidence")
    receipt = tmp_path / "receipt.json"
    receipt.write_text(json.dumps({
        "stage_id": "WORLD_SEED",
        "status": "PASS",
        "verified_by": "Creator",
        "checks": [{"id": "seed", "status": "PASS"}],
        "artifacts": [{"path": "seed-evidence.md", "sha256": "0" * 64}],
    }))
    with pytest.raises(ValueError, match="hash mismatch"):
        record_stage_receipt(project, receipt)


def test_production_status_reports_blocked_and_next_stage(tmp_path):
    world = tmp_path / "world"
    write_world(world)
    project = tmp_path / "project"
    initialize_production(project, world)
    status = production_status(project)
    assert status["next_stage"] == "WORLD_SEED"
    assert status["episode_count"] == 300
    assert len(status["blocked_stages"]) == len(STAGES) - 1


def test_artifacts_cannot_escape_project_directory(tmp_path):
    world = tmp_path / "world"
    write_world(world)
    project = tmp_path / "project"
    initialize_production(project, world)
    receipt = tmp_path / "receipt.json"
    outside = tmp_path / "outside.md"
    outside.write_text("evidence")
    receipt.write_text(json.dumps({
        "stage_id": "WORLD_SEED",
        "status": "PASS",
        "verified_by": "Creator",
        "checks": [{"id": "seed", "status": "PASS"}],
        "artifacts": [{"path": "../outside.md", "sha256": hashlib.sha256(outside.read_bytes()).hexdigest()}],
    }))
    with pytest.raises(ValueError, match="inside the project"):
        record_stage_receipt(project, receipt)


def test_all_registered_worlds_have_namespaced_but_unmeasured_genesis_dossiers():
    repository_root = Path(__file__).resolve().parents[1]
    registered = [
        "nexus-genesis",
        "pelagic-crown-jelani",
        "transmigration-phantom-kernel",
        "through-the-dust-duat",
    ]
    world_ids = set()
    for directory in registered:
        report = audit_world_package(repository_root / "seeds" / directory)
        assert report["world_id"], directory
        assert report["world_id"] not in world_ids
        world_ids.add(report["world_id"])
        assert report["status"] == "FAIL", directory
        assert len(report["domains"]) == len(WORLD_DOMAINS)
        assert all(domain["status"] == "FAIL" for domain in report["domains"].values())


def test_live_world_generation_is_blocked_until_genesis_passes(tmp_path):
    import subprocess
    import sys

    repository_root = Path(__file__).resolve().parents[1]
    script = repository_root / "cinema_swarm.py"
    world = repository_root / "seeds" / "pelagic-crown-jelani"
    result = subprocess.run(
        [
            sys.executable, str(script), "--world", str(world),
            "--output", str(tmp_path / "pilot.md"),
        ],
        cwd=repository_root, capture_output=True, text=True, check=False,
    )
    assert result.returncode == 3
    assert "World Genesis is incomplete" in result.stderr
    assert not (tmp_path / "pilot.md").exists()


def test_episode_stage_receipt_must_cover_every_episode():
    state = {
        "target": {"seasons": 3, "episodes_per_season": 2, "runtime_seconds": {"minimum": 60, "maximum": 120}},
        "episodes": {"S01E001": {}, "S01E002": {}},
    }
    receipt = {
        "episode_results": [
            {"episode_id": "S01E001", "status": "PASS", "artifact_path": "scripts/001.md"}
        ]
    }
    with pytest.raises(ValueError, match="episode coverage mismatch"):
        _validate_scope_coverage("EPISODE_WRITING", receipt, state, [{"path": "scripts/001.md", "sha256": "a"}])


def test_episode_master_must_meet_micro_drama_runtime():
    state = {
        "target": {"seasons": 3, "episodes_per_season": 1, "runtime_seconds": {"minimum": 60, "maximum": 120}},
        "episodes": {"S01E001": {}},
    }
    receipt = {
        "episode_results": [
            {"episode_id": "S01E001", "status": "PASS", "artifact_path": "renders/001.mp4", "runtime_seconds": 45}
        ]
    }
    with pytest.raises(ValueError, match="between 60 and 120"):
        _validate_scope_coverage("EDIT_ASSEMBLY", receipt, state, [{"path": "renders/001.mp4", "sha256": "a"}])


def test_season_architecture_must_map_all_three_seasons_and_full_episode_count():
    state = {
        "target": {"seasons": 3, "episodes_per_season": 60},
        "episodes": {},
    }
    receipt = {
        "season_results": [
            {"season_id": "S01", "status": "PASS", "episode_count": 60, "episode_ids": [f"S01E{i:03d}" for i in range(1, 61)]},
            {"season_id": "S02", "status": "PASS", "episode_count": 60, "episode_ids": [f"S02E{i:03d}" for i in range(1, 61)]},
        ]
    }
    with pytest.raises(ValueError, match="cover S01, S02, and S03"):
        _validate_scope_coverage("SEASON_ARCHITECTURE", receipt, state, [])


def test_duat_registered_format_is_preserved(tmp_path):
    world = Path(__file__).resolve().parents[1] / "seeds" / "through-the-dust-duat"
    result = initialize_production(tmp_path / "duat", world)
    assert result["state"]["target"]["episodes_per_season"] == 50
    assert result["state"]["target"]["total_episodes"] == 150
    assert len(result["state"]["episodes"]) == 150
    assert result["state"]["fulfillment"]["status"] == "NOT_FULFILLED"
    with pytest.raises(ValueError, match="50 episodes per season"):
        initialize_production(tmp_path / "incorrect", world, episodes_per_season=100)
