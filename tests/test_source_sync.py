import base64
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


def make_opener(files, blobs=None):
    blobs = blobs or {}
    calls = []

    def opener(request, timeout=30):
        url = request.full_url
        calls.append(url)
        if "/commits/" in url:
            return FakeResponse({"commit": {"tree": {"sha": "tree-sha"}}})
        if "/git/trees/" in url:
            return FakeResponse({
                "truncated": False,
                "tree": [
                    {"path": path, "sha": value if isinstance(value, str) else value["sha"], "type": "blob"}
                    for path, value in files.items()
                ],
            })
        if "/git/blobs/" in url:
            sha = url.rsplit("/", 1)[-1]
            if sha not in blobs:
                raise HTTPError(url, 404, "Not Found", {}, io.BytesIO())
            encoded = base64.b64encode(blobs[sha].encode("utf-8")).decode("ascii")
            return FakeResponse({"encoding": "base64", "content": encoded})
        raise AssertionError(f"Unexpected GitHub request: {url}")

    opener.calls = calls
    return opener


def test_compare_manifest_detects_unchanged_changed_and_missing_with_diff():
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
        opener=make_opener(
            {"same.md": "abc", "changed.md": "new"},
            blobs={"old": "before line\n", "new": "after line\n"},
        ),
    )
    assert [item["status"] for item in results] == ["UNCHANGED", "CHANGED", "MISSING"]
    assert results[1]["review"] == "CREATOR_REVIEW_REQUIRED"
    assert "-before line" in results[1]["diff"]
    assert "+after line" in results[1]["diff"]
    assert results[2]["current_blob_sha"] == ""


def test_sync_sources_writes_diff_and_pending_approval_without_mutating_manifest(tmp_path):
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
        opener=make_opener(
            {"story.md": "new"},
            blobs={"old": "old canon\n", "new": "new canon\n"},
        ),
    )
    report = report_path.read_text(encoding="utf-8")
    assert result["changed"] == 1
    assert "REPORT ONLY" in report
    assert "old canon" in report and "new canon" in report
    assert "NOT APPROVED" in report
    assert "Canon update authorized: **false**" in report
    assert manifest_path.read_text(encoding="utf-8") == before


def test_private_governance_changes_are_hash_only_and_redacted():
    manifest = {
        "world_id": "world-test",
        "source_repository": "Dreamcorpus/siren-avatar",
        "source_ref": "main",
        "files": [{
            "path": "private/charter.md",
            "blob_sha": "old-private",
            "category": "private_governance",
        }],
    }
    opener = make_opener({"private/charter.md": "new-private"})
    results = compare_manifest(manifest, opener=opener)
    report = render_report(manifest, results)

    assert results[0]["status"] == "CHANGED"
    assert results[0]["diff"] == ""
    assert not any("/git/blobs/" in url for url in opener.calls)
    assert "REDACTED" in report
    assert "NOT APPROVED" in report


def test_sync_policy_cannot_be_changed_to_auto_update(tmp_path):
    manifest_path = tmp_path / "manifest.json"
    manifest_path.write_text(json.dumps({"policy": {"mode": "auto_update"}}), encoding="utf-8")
    with pytest.raises(ValueError, match="report_only"):
        sync_sources(manifest_path, tmp_path / "report.md")


def test_truncated_remote_tree_blocks_audit():
    from sync_world_sources import fetch_remote_tree

    def opener(request, timeout=30):
        if "/commits/" in request.full_url:
            return FakeResponse({"commit": {"tree": {"sha": "tree-sha"}}})
        return FakeResponse({"truncated": True, "tree": []})

    with pytest.raises(ValueError, match="truncated"):
        fetch_remote_tree("Dreamcorpus/siren-avatar", "main", opener=opener)



def test_manifest_paths_are_resolved_under_source_root():
    manifest = {
        "source_repository": "Dreamcorpus/siren-avatar",
        "source_ref": "main",
        "source_root": "apps/novel-forge",
        "files": [{
            "path": "storymaps/story.md",
            "blob_sha": "same",
            "category": "canon",
        }],
    }
    results = compare_manifest(
        manifest,
        opener=make_opener({"apps/novel-forge/storymaps/story.md": "same"}),
    )
    assert results[0]["status"] == "UNCHANGED"
