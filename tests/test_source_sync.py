import io
import json
from pathlib import Path
from urllib.error import HTTPError

import pytest

from sync_world_sources import compare_manifest, render_report, sync_sources


class FakeResponse:
    def __init__(self, payload):
        self.payload = payload

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False

    def read(self):
        return json.dumps(self.payload).encode("utf-8")


def make_opener(mapping):
    def opener(request, timeout=30):
        path = request.full_url.split("/contents/", 1)[1].split("?", 1)[0]
        path = path.replace("%20", " ")
        if path not in mapping:
            raise HTTPError(request.full_url, 404, "Not Found", {}, io.BytesIO())
        return FakeResponse({"type": "file", "sha": mapping[path]})
    return opener


def test_compare_manifest_detects_unchanged_changed_and_missing():
    manifest = {
        "source_repository": "Dreamcorpus/siren-avatar",
        "source_ref": "main",
        "files": [
            {"path": "same.md", "blob_sha": "abc", "category": "canon"},
            {"path": "changed.md", "blob_sha": "old", "category": "canon"},
            {"path": "missing.md", "blob_sha": "gone", "category": "canon"},
        ],
    }
    results = compare_manifest(
        manifest,
        opener=make_opener({"same.md": "abc", "changed.md": "new"}),
    )
    assert [item["status"] for item in results] == ["UNCHANGED", "CHANGED", "MISSING"]
    assert results[1]["review"] == "CREATOR_REVIEW_REQUIRED"
    assert results[2]["current_blob_sha"] == ""


def test_sync_sources_writes_report_without_mutating_manifest(tmp_path):
    manifest = {
        "world_id": "world-test",
        "source_repository": "Dreamcorpus/siren-avatar",
        "source_ref": "main",
        "hash_algorithm": "git_blob_sha1",
        "policy": {"mode": "report_only"},
        "files": [{"path": "story.md", "blob_sha": "old", "category": "canon"}],
    }
    manifest_path = tmp_path / "manifest.json"
    report_path = tmp_path / "report.md"
    manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
    before = manifest_path.read_text(encoding="utf-8")
    result = sync_sources(
        manifest_path,
        report_path,
        opener=make_opener({"story.md": "new"}),
    )
    report = report_path.read_text(encoding="utf-8")
    assert result["changed"] == 1
    assert "REPORT ONLY" in report
    assert "CREATOR" in report or "Creator" in report
    assert manifest_path.read_text(encoding="utf-8") == before


def test_sync_policy_cannot_be_changed_to_auto_update(tmp_path):
    manifest_path = tmp_path / "manifest.json"
    manifest_path.write_text(json.dumps({"policy": {"mode": "auto_update"}}), encoding="utf-8")
    with pytest.raises(ValueError, match="report_only"):
        sync_sources(manifest_path, tmp_path / "report.md")
