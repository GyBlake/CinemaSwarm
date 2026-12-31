import sys
import types
from pathlib import Path

# Lightweight SDK stand-ins let pure workflow functions be tested without network calls.
class StubAgent:
    def __init__(self, **kwargs):
        self.kwargs = kwargs
    def as_tool(self, **kwargs):
        return kwargs

sys.modules.setdefault("agents", types.SimpleNamespace(Agent=StubAgent, Runner=types.SimpleNamespace()))
sys.modules.setdefault("dotenv", types.SimpleNamespace(load_dotenv=lambda: None))

from cinema_swarm import DEFAULT_BRIEF, build_request, parse_args, write_packet, world_seed_to_brief


def test_default_brief_is_generic():
    assert "Lantern City" in DEFAULT_BRIEF
    assert "Main Character:" in DEFAULT_BRIEF


def test_request_contains_brief():
    assert "cartographer" in build_request(DEFAULT_BRIEF)


def test_empty_brief_rejected():
    import pytest
    with pytest.raises(ValueError):
        build_request("   ")


def test_output_refuses_overwrite(tmp_path):
    import pytest
    path = tmp_path / "packet.md"
    write_packet(path, "first")
    with pytest.raises(FileExistsError):
        write_packet(path, "second")
    assert path.read_text() == "first"
    write_packet(path, "second", overwrite=True)
    assert path.read_text() == "second"


def test_cli_dry_run_flag():
    assert parse_args(["--dry-run"]).dry_run is True

def test_dry_run_without_sdk(tmp_path):
    import subprocess
    from pathlib import Path
    script = Path(__file__).resolve().parents[1] / "cinema_swarm.py"
    result = subprocess.run(
        [sys.executable, str(script), "--dry-run"],
        cwd=tmp_path, capture_output=True, text=True, check=False
    )
    assert result.returncode == 0, result.stderr
    assert "Lantern City" in result.stdout
    assert "SERIES BRIEF:" in result.stdout
    assert not (tmp_path / "pilot_sequence.md").exists()


def world_seed_fixture():
    return {
        "schema": "navel-gazer.cinema-swarm-world-seed.v1",
        "worldId": "nexus-world:forge",
        "revision": 2,
        "world": {
            "name": "Forge World",
            "domainId": "forge",
            "genre": "Nexus semantic domain",
            "visualTheme": "creation",
            "description": "A creative domain for multimedia and generative systems."
        },
        "characters": [{"id": "siren.instance.001", "name": "Siren", "roles": ["companion", "assistant"]}],
        "scenes": [{"id": "forge-arrival", "name": "Forge Arrival", "location": "forge"}],
        "metadata": {"handoffStatus": "LOCAL_SEED_PREVIEW", "imported": False, "assetManifest": {"schema": "nexus.world-assets.v1", "uri": "/assets/worlds/shamayim-harbor/manifest.json", "revision": 1}},
        "provenance": {"source": "Navel-Gazer", "createdAt": "2026-12-20T12:00:00Z"}
    }


def test_nexus_world_seed_becomes_canonical_production_brief():
    brief = world_seed_to_brief(world_seed_fixture())
    assert "nexus-world:forge" in brief
    assert "Forge World" in brief
    assert "siren.instance.001" in brief
    assert "forge-arrival" in brief
    assert "Preserve the stable world ID" in brief
    assert "nexus.world-assets.v1" in brief
    assert "/assets/worlds/shamayim-harbor/manifest.json" in brief


def test_world_seed_rejects_wrong_schema_and_duplicate_records():
    import pytest
    payload = world_seed_fixture()
    payload["schema"] = "unknown"
    with pytest.raises(ValueError, match="schema"):
        world_seed_to_brief(payload)
    payload = world_seed_fixture()
    payload["scenes"].append(payload["scenes"][0])
    with pytest.raises(ValueError, match="duplicate id"):
        world_seed_to_brief(payload)


def test_world_seed_cli_dry_run(tmp_path):
    import json
    import subprocess
    script = Path(__file__).resolve().parents[1] / "cinema_swarm.py"
    seed_file = tmp_path / "forge-world.json"
    seed_file.write_text(json.dumps(world_seed_fixture()), encoding="utf-8")
    result = subprocess.run(
        [sys.executable, str(script), "--world-seed", str(seed_file), "--dry-run"],
        cwd=tmp_path, capture_output=True, text=True, check=False
    )
    assert result.returncode == 0, result.stderr
    assert "NEXUS WORLD SEED IMPORT" in result.stdout
    assert "nexus-world:forge" in result.stdout
    assert not (tmp_path / "pilot_sequence.md").exists()


def test_world_seed_validates_asset_manifest_pointer():
    import pytest
    payload = world_seed_fixture()
    payload["metadata"]["assetManifest"]["revision"] = 0
    with pytest.raises(ValueError, match="positive integer"):
        world_seed_to_brief(payload)
    payload = world_seed_fixture()
    payload["metadata"]["assetManifest"]["uri"] = "../untrusted/manifest.json"
    with pytest.raises(ValueError, match="package path"):
        world_seed_to_brief(payload)
    payload = world_seed_fixture()
    payload["metadata"]["assetManifest"]["schema"] = "unknown"
    with pytest.raises(ValueError, match="schema"):
        world_seed_to_brief(payload)


def test_unregistered_world_seed_cannot_start_live_production(tmp_path):
    import json, subprocess
    seed = tmp_path / "seed.json"
    seed.write_text(json.dumps(world_seed_fixture()), encoding="utf-8")
    script = Path(__file__).resolve().parents[1] / "cinema_swarm.py"
    result = subprocess.run([sys.executable, str(script), "--world-seed", str(seed)], cwd=tmp_path, capture_output=True, text=True)
    assert result.returncode == 2
    assert "register" in result.stderr
    assert not (tmp_path / "pilot_sequence.md").exists()
