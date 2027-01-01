"""Deterministic production governance for CinemaSwarm.

A world seed is not production-ready merely because it can be loaded.
This module enforces explicit genesis completeness, ordered production gates,
evidence-backed stage receipts, and a three-season fulfillment target.
"""
from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path
from typing import Any

WORKFLOW_VERSION = 1
WORLD_DOMAINS = {
    "cosmology": {"kind": "text", "minimum": 240},
    "geography": {"kind": "items", "minimum": 3},
    "history": {"kind": "items", "minimum": 5},
    "ecology": {"kind": "items", "minimum": 3},
    "peoples": {"kind": "items", "minimum": 3},
    "culture": {"kind": "items", "minimum": 3},
    "language": {"kind": "items", "minimum": 3},
    "politics": {"kind": "items", "minimum": 3},
    "economy": {"kind": "items", "minimum": 3},
    "technology_or_magic": {"kind": "items", "minimum": 3},
    "spirituality": {"kind": "items", "minimum": 3},
    "conflict_system": {"kind": "items", "minimum": 3},
    "narrative_engine": {"kind": "text", "minimum": 300},
    "visual_identity": {"kind": "text", "minimum": 240},
    "audio_identity": {"kind": "text", "minimum": 200},
}
STAGES = (
    "WORLD_SEED",
    "WORLD_GENESIS",
    "CANON_LOCK",
    "FRANCHISE_ARCHITECTURE",
    "SEASON_ARCHITECTURE",
    "EPISODE_WRITING",
    "STORYBOARD",
    "ASSET_PRODUCTION",
    "EDIT_ASSEMBLY",
    "EPISODE_QA",
    "SEASON_FULFILLMENT",
    "FRANCHISE_QA",
    "DISTRIBUTION",
    "ARCHIVE",
)


def _read_json(path: Path) -> dict[str, Any]:
    value = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(value, dict):
        raise ValueError(f"Expected a JSON object: {path}")
    return value


def _meaningful_text(value: Any) -> str:
    if isinstance(value, str):
        return value.strip()
    if isinstance(value, (list, dict)):
        return json.dumps(value, ensure_ascii=False, sort_keys=True)
    return ""


def audit_world_package(world_dir: Path) -> dict[str, Any]:
    """Return a deterministic completeness report; never edits or invents canon."""
    world_dir = Path(world_dir)
    issues: list[dict[str, str]] = []
    brief_path = world_dir / "series.txt"
    index_path = world_dir / "world-index.json"
    if not brief_path.is_file() or not brief_path.read_text(encoding="utf-8").strip():
        issues.append({"code": "SEED_BRIEF_MISSING", "detail": "A non-empty series.txt is required."})
    if not index_path.is_file():
        issues.append({"code": "WORLD_INDEX_MISSING", "detail": "world-index.json is required."})
        return {"status": "FAIL", "world_id": None, "issues": issues, "domains": {}}
    try:
        index = _read_json(index_path)
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        return {
            "status": "FAIL", "world_id": None,
            "issues": [{"code": "WORLD_INDEX_INVALID", "detail": str(exc)}],
            "domains": {},
        }

    world_id = index.get("world_id")
    isolation = index.get("isolation")
    if not isinstance(world_id, str) or not world_id.strip():
        issues.append({"code": "WORLD_ID_MISSING", "detail": "world-index.json must declare world_id."})
    if not isinstance(isolation, dict) or isolation.get("namespace") != world_id:
        issues.append({"code": "NAMESPACE_MISMATCH", "detail": "isolation.namespace must exactly match world_id."})

    genesis = index.get("genesis")
    if not isinstance(genesis, dict):
        genesis = {}
        issues.append({"code": "GENESIS_DOSSIER_MISSING", "detail": "The structured genesis dossier is missing."})

    domain_results: dict[str, dict[str, Any]] = {}
    for name, rule in WORLD_DOMAINS.items():
        entry = genesis.get(name)
        domain_issues: list[str] = []
        if not isinstance(entry, dict):
            domain_issues.append("domain record missing")
        else:
            if entry.get("status") != "approved":
                domain_issues.append("status must be approved")
            if entry.get("approval") != "creator":
                domain_issues.append("approval must be creator")
            content = entry.get("content")
            rendered = _meaningful_text(content)
            if rule["kind"] == "text":
                if not isinstance(content, str) or len(content.strip()) < rule["minimum"]:
                    domain_issues.append(f"content must contain at least {rule['minimum']} characters")
            else:
                if not isinstance(content, list) or len(content) < rule["minimum"]:
                    domain_issues.append(f"content must contain at least {rule['minimum']} distinct entries")
                elif any(len(_meaningful_text(item)) < 35 for item in content):
                    domain_issues.append("each entry must contain at least 35 characters of substantive content")
            if rendered and any(token in rendered.lower() for token in ("todo", "tbd", "placeholder", "fill this in")):
                domain_issues.append("placeholder content is not acceptable")
        domain_results[name] = {"status": "PASS" if not domain_issues else "FAIL", "issues": domain_issues}
        for detail in domain_issues:
            issues.append({"code": "GENESIS_DOMAIN_INCOMPLETE", "detail": f"{name}: {detail}"})

    if not isinstance(index.get("canon_locks"), list):
        issues.append({"code": "CANON_LOCKS_MISSING", "detail": "canon_locks must be an explicit list, even when empty."})
    source_map = world_dir / "source-map.md"
    if not source_map.is_file() or not source_map.read_text(encoding="utf-8").strip():
        issues.append({"code": "SOURCE_MAP_MISSING", "detail": "A source-map.md must establish provenance and canon authority."})

    return {
        "status": "PASS" if not issues else "FAIL",
        "world_id": world_id,
        "multiverse_role": index.get("multiverse_role", "unassigned"),
        "domains": domain_results,
        "issues": issues,
    }


def initialize_production(
    project_dir: Path,
    world_dir: Path,
    *,
    seasons: int = 3,
    episodes_per_season: int | None = None,
    runtime_min_seconds: int = 60,
    runtime_max_seconds: int = 120,
) -> dict[str, Any]:
    """Create a resumable production ledger without claiming any stage is complete."""
    if seasons != 3:
        raise ValueError("CinemaSwarm franchise fulfillment requires exactly 3 seasons.")
    if runtime_min_seconds != 60 or runtime_max_seconds != 120:
        raise ValueError("The micro-drama runtime contract is 60–120 seconds per episode.")
    report = audit_world_package(world_dir)
    index = _read_json(Path(world_dir) / "world-index.json")
    world_id = index.get("world_id")
    if not isinstance(world_id, str) or not world_id:
        raise ValueError("Cannot initialize production without a valid world_id.")
    # Registered Creator format outranks a generic planning default. The Duat
    # series is explicitly 3 seasons × 50, not 60–120 episodes per season.
    world_format = index.get("format")
    if world_id == "world-through-the-dust-duat":
        if not isinstance(world_format, dict) or world_format.get("seasons") != 3 or world_format.get("episodes_per_season") != 50 or world_format.get("episodes") != 150:
            raise ValueError("Through the Dust format must remain exactly 150 episodes across three seasons.")
        if episodes_per_season is not None and episodes_per_season != 50:
            raise ValueError("Through the Dust must use 50 episodes per season; changing its target requires Creator review.")
        episodes_per_season = 50
    else:
        episodes_per_season = 100 if episodes_per_season is None else episodes_per_season
        if type(episodes_per_season) is not int or not 60 <= episodes_per_season <= 120:
            raise ValueError("Each season must target between 60 and 120 episodes.")
    project_dir = Path(project_dir)
    project_dir.mkdir(parents=True, exist_ok=True)
    state_path = project_dir / "production-state.json"
    if state_path.exists():
        raise FileExistsError(f"Production ledger already exists: {state_path}")
    state = {
        "workflow_version": WORKFLOW_VERSION,
        "project_id": project_dir.name,
        "world_id": world_id,
        "multiverse_role": index.get("multiverse_role", "unassigned"),
        "target": {
            "seasons": seasons,
            "episodes_per_season": episodes_per_season,
            "total_episodes": seasons * episodes_per_season,
            "runtime_seconds": {"minimum": runtime_min_seconds, "maximum": runtime_max_seconds},
        },
        "world_genesis_at_initialization": report,
        "stages": {
            stage: {"status": "BLOCKED" if i else "PENDING", "receipt": None}
            for i, stage in enumerate(STAGES)
        },
        "episodes": {
            f"S{season:02d}E{episode:03d}": {"status": "NOT_STARTED", "assets": [], "qa": None}
            for season in range(1, seasons + 1)
            for episode in range(1, episodes_per_season + 1)
        },
        "fulfillment": {"status": "NOT_FULFILLED", "delivered_episodes": 0},
    }
    _atomic_json(state_path, state)
    return {"state_path": str(state_path), "state": state}


def _atomic_json(path: Path, value: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    os.replace(temporary, path)


def production_status(project_dir: Path) -> dict[str, Any]:
    state_path = Path(project_dir) / "production-state.json"
    if not state_path.is_file():
        raise FileNotFoundError(f"Production ledger not found: {state_path}")
    state = _read_json(state_path)
    completed = [name for name, data in state.get("stages", {}).items() if data.get("status") == "PASS"]
    blocked = [name for name, data in state.get("stages", {}).items() if data.get("status") == "BLOCKED"]
    return {
        "project_id": state.get("project_id"),
        "world_id": state.get("world_id"),
        "target": state.get("target"),
        "completed_stages": completed,
        "blocked_stages": blocked,
        "next_stage": next((s for s in STAGES if state["stages"][s]["status"] != "PASS"), None),
        "episode_count": len(state.get("episodes", {})),
        "fulfillment": state.get("fulfillment"),
    }


def _validate_scope_coverage(stage: str, receipt: dict[str, Any], state: dict[str, Any], verified_artifacts: list[dict[str, str]]) -> None:
    """Prevent a batch or season receipt from standing in for missing episodes."""
    target = state["target"]
    artifact_paths = {item["path"] for item in verified_artifacts}
    expected_episode_ids = set(state.get("episodes", {}))
    expected_seasons = {f"S{n:02d}" for n in range(1, target["seasons"] + 1)}

    if stage == "SEASON_ARCHITECTURE":
        seasons = receipt.get("season_results")
        if not isinstance(seasons, list):
            raise ValueError("SEASON_ARCHITECTURE receipt requires season_results for all three seasons.")
        by_id = {item.get("season_id"): item for item in seasons if isinstance(item, dict)}
        if set(by_id) != expected_seasons:
            raise ValueError("SEASON_ARCHITECTURE must cover S01, S02, and S03 exactly.")
        for season_id, item in by_id.items():
            count = item.get("episode_count")
            if count != target["episodes_per_season"]:
                raise ValueError(f"{season_id} must contain exactly {target['episodes_per_season']} planned episodes.")
            if item.get("status") != "PASS":
                raise ValueError(f"{season_id} episode map has not passed.")
            episode_ids = item.get("episode_ids")
            expected = {f"{season_id}E{n:03d}" for n in range(1, count + 1)}
            if not isinstance(episode_ids, list) or set(episode_ids) != expected:
                raise ValueError(f"{season_id} episode index is incomplete or non-sequential.")
    if stage in {"EPISODE_WRITING", "STORYBOARD", "ASSET_PRODUCTION", "EDIT_ASSEMBLY", "EPISODE_QA"}:
        results = receipt.get("episode_results")
        if not isinstance(results, list):
            raise ValueError(f"{stage} receipt requires episode_results covering every target episode.")
        by_id = {item.get("episode_id"): item for item in results if isinstance(item, dict)}
        if set(by_id) != expected_episode_ids:
            missing = sorted(expected_episode_ids - set(by_id))
            extra = sorted(set(by_id) - expected_episode_ids)
            raise ValueError(f"{stage} episode coverage mismatch; missing={missing[:5]}, extra={extra[:5]}.")
        for episode_id, item in by_id.items():
            if item.get("status") != "PASS":
                raise ValueError(f"{episode_id} has not passed {stage}.")
            artifact_path = item.get("artifact_path")
            if not isinstance(artifact_path, str) or artifact_path not in artifact_paths:
                raise ValueError(f"{episode_id} must reference a hash-verified stage artifact.")
            if stage in {"EDIT_ASSEMBLY", "EPISODE_QA"}:
                runtime = item.get("runtime_seconds")
                if not isinstance(runtime, (int, float)) or not 60 <= runtime <= 120:
                    raise ValueError(f"{episode_id} must have a measured runtime between 60 and 120 seconds.")
    if stage == "SEASON_FULFILLMENT":
        seasons = receipt.get("season_results")
        if not isinstance(seasons, list):
            raise ValueError("SEASON_FULFILLMENT requires season_results for all three seasons.")
        by_id = {item.get("season_id"): item for item in seasons if isinstance(item, dict)}
        if set(by_id) != expected_seasons:
            raise ValueError("SEASON_FULFILLMENT must cover all three seasons exactly.")
        for season_id, item in by_id.items():
            if item.get("status") != "PASS" or item.get("episode_count") != target["episodes_per_season"]:
                raise ValueError(f"{season_id} is not fully fulfilled at the required episode count.")
            if item.get("master_artifact") not in artifact_paths:
                raise ValueError(f"{season_id} must reference a hash-verified season master.")
    if stage == "DISTRIBUTION":
        distributed = receipt.get("distributed_episode_ids")
        if not isinstance(distributed, list) or set(distributed) != expected_episode_ids:
            raise ValueError("DISTRIBUTION must cover every target episode exactly.")
    if stage == "ARCHIVE":
        manifest = receipt.get("archive_manifest")
        if not isinstance(manifest, str) or manifest not in artifact_paths:
            raise ValueError("ARCHIVE requires a hash-verified final archive manifest.")


def record_stage_receipt(project_dir: Path, receipt_path: Path) -> dict[str, Any]:
    """Accept a stage only when ordered dependencies and all evidence files pass."""
    project_dir = Path(project_dir)
    receipt_path = Path(receipt_path)
    state_path = project_dir / "production-state.json"
    state = _read_json(state_path)
    receipt = _read_json(receipt_path)
    stage = receipt.get("stage_id")
    if stage not in STAGES:
        raise ValueError(f"Unknown production stage: {stage}")
    position = STAGES.index(stage)
    if position and state["stages"][STAGES[position - 1]]["status"] != "PASS":
        raise PermissionError(f"Cannot complete {stage}; prerequisite {STAGES[position - 1]} has not passed.")
    if receipt.get("status") != "PASS":
        raise ValueError("A stage receipt must have status PASS.")
    checks = receipt.get("checks")
    if not isinstance(checks, list) or not checks or any(
        not isinstance(check, dict) or check.get("status") != "PASS" for check in checks
    ):
        raise ValueError("Every stage receipt must contain a non-empty list of PASS checks.")
    verifier = receipt.get("verified_by")
    if not isinstance(verifier, str) or not verifier.strip():
        raise ValueError("Stage receipt must identify its verifier.")
    artifacts = receipt.get("artifacts")
    if not isinstance(artifacts, list) or not artifacts:
        raise ValueError("Stage receipt must list its evidence artifacts.")
    verified_artifacts = []
    for item in artifacts:
        if not isinstance(item, dict) or not isinstance(item.get("path"), str):
            raise ValueError("Each artifact must declare a relative path and SHA-256.")
        artifact_path = (project_dir / item["path"]).resolve()
        if project_dir.resolve() not in artifact_path.parents:
            raise ValueError("Evidence artifacts must remain inside the project directory.")
        if not artifact_path.is_file():
            raise FileNotFoundError(f"Evidence artifact missing: {item['path']}")
        digest = hashlib.sha256(artifact_path.read_bytes()).hexdigest()
        if digest != item.get("sha256"):
            raise ValueError(f"Evidence hash mismatch: {item['path']}")
        verified_artifacts.append({"path": item["path"], "sha256": digest})
    _validate_scope_coverage(stage, receipt, state, verified_artifacts)
    if stage in {"WORLD_SEED", "WORLD_GENESIS"}:
        world_dir_value = receipt.get("world_dir")
        if not isinstance(world_dir_value, str) or not world_dir_value.strip():
            raise ValueError(f"{stage} receipt must identify world_dir.")
        world_dir = Path(world_dir_value)
        index_path = world_dir / "world-index.json"
        brief_path = world_dir / "series.txt"
        source_map_path = world_dir / "source-map.md"
        if not brief_path.is_file() or not brief_path.read_text(encoding="utf-8").strip():
            raise FileNotFoundError("WORLD_SEED requires a non-empty series.txt.")
        if not index_path.is_file() or not source_map_path.is_file():
            raise FileNotFoundError("WORLD_SEED requires world-index.json and source-map.md.")
        world_index = _read_json(index_path)
        if world_index.get("world_id") != state.get("world_id"):
            raise ValueError("Receipt world_id does not match the production ledger namespace.")
        if stage == "WORLD_GENESIS":
            world_report = audit_world_package(world_dir)
            if world_report["status"] != "PASS":
                raise PermissionError("World Genesis cannot pass: " + "; ".join(i["detail"] for i in world_report["issues"]))
    state["stages"][stage] = {
        "status": "PASS",
        "receipt": {
            "path": str(receipt_path),
            "verified_by": verifier,
            "checks": checks,
            "artifacts": verified_artifacts,
        },
    }
    next_index = position + 1
    if next_index < len(STAGES) and state["stages"][STAGES[next_index]]["status"] == "BLOCKED":
        state["stages"][STAGES[next_index]]["status"] = "PENDING"
    _atomic_json(state_path, state)
    return production_status(project_dir)
