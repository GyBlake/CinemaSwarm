"""Review registered world-source changes without mutating canon.

The audit reads Git tree metadata for every manifest entry. It fetches blob text
only for changed public sources, never for private-governance sources. All output
is report-only and includes an explicit, unsigned Creator approval record.
"""
from __future__ import annotations

import argparse
import base64
import difflib
import json
import os
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen


def _github_url(repository: str, endpoint: str) -> str:
    owner, name = repository.split("/", 1)
    return f"https://api.github.com/repos/{owner}/{name}/{endpoint.lstrip('/')}"


def _request_json(url: str, opener=None) -> dict:
    opener = opener or urlopen
    request = Request(
        url,
        headers={
            "Accept": "application/vnd.github+json",
            "User-Agent": "CinemaSwarm-world-source-auditor",
            **(
                {"Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}"}
                if os.environ.get("GITHUB_TOKEN") else {}
            ),
        },
    )
    with opener(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))


def fetch_remote_tree(repository: str, ref: str, opener=None) -> dict[str, str]:
    """Resolve a ref to its recursive Git tree without downloading file contents."""
    commit = _request_json(
        _github_url(repository, f"commits/{quote(ref, safe='')}"), opener
    )
    try:
        tree_sha = commit["commit"]["tree"]["sha"]
    except (KeyError, TypeError) as exc:
        raise ValueError(f"GitHub did not return a tree SHA for ref {ref!r}") from exc
    tree = _request_json(
        _github_url(repository, f"git/trees/{tree_sha}?recursive=1"), opener
    )
    if tree.get("truncated"):
        raise ValueError("GitHub returned a truncated source tree; audit is BLOCKED")
    entries = tree.get("tree")
    if not isinstance(entries, list):
        raise ValueError("GitHub did not return a valid source tree")
    return {
        item["path"]: item["sha"]
        for item in entries
        if item.get("type") == "blob"
        and isinstance(item.get("path"), str)
        and isinstance(item.get("sha"), str)
    }


def fetch_remote_blob_sha(repository: str, path: str, ref: str, opener=None) -> str | None:
    """Look up a blob SHA from tree metadata without fetching the file body."""
    return fetch_remote_tree(repository, ref, opener=opener).get(path)


def fetch_blob_text(repository: str, blob_sha: str, opener=None) -> str:
    """Fetch and decode one Git blob. Call only for approved public-source review."""
    payload = _request_json(
        _github_url(repository, f"git/blobs/{quote(blob_sha, safe='')}"), opener
    )
    content = payload.get("content")
    encoding = payload.get("encoding")
    if not isinstance(content, str):
        raise ValueError(f"GitHub blob {blob_sha} did not contain text content")
    if encoding == "base64":
        raw = base64.b64decode(content)
    elif encoding == "utf-8":
        raw = content.encode("utf-8")
    else:
        raise ValueError(f"Unsupported GitHub blob encoding for {blob_sha}")
    try:
        return raw.decode("utf-8")
    except UnicodeDecodeError as exc:
        raise ValueError(f"Source blob {blob_sha} is not UTF-8 text") from exc


def compare_manifest(manifest: dict, opener=None) -> list[dict[str, str]]:
    repository = manifest["source_repository"]
    ref = manifest["source_ref"]
    remote_tree = fetch_remote_tree(repository, ref, opener=opener)
    source_root = manifest.get("source_root", "").strip("/")
    results = []
    for item in manifest["files"]:
        path = item["path"]
        remote_path = f"{source_root}/{path}" if source_root else path
        category = item.get("category", "unclassified")
        current = remote_tree.get(remote_path)
        baseline = item["blob_sha"]
        if current is None:
            status = "MISSING"
        elif current == baseline:
            status = "UNCHANGED"
        else:
            status = "CHANGED"
        result = {
            "path": path,
            "category": category,
            "baseline_blob_sha": baseline,
            "current_blob_sha": current or "",
            "status": status,
            "review": "NO_REVIEW" if status == "UNCHANGED" else "CREATOR_REVIEW_REQUIRED",
            "diff": "",
        }
        # Private governance documents are hash-checked only. Their text is
        # deliberately never fetched, diffed, or included in the report.
        if status == "CHANGED" and category != "private_governance":
            before = fetch_blob_text(repository, baseline, opener=opener)
            after = fetch_blob_text(repository, current, opener=opener)
            diff = difflib.unified_diff(
                before.splitlines(keepends=True),
                after.splitlines(keepends=True),
                fromfile=f"baseline/{path}",
                tofile=f"current/{path}",
            )
            result["diff"] = "".join(diff)
        results.append(result)
    return results


def render_report(manifest: dict, results: list[dict[str, str]]) -> str:
    changed = sum(item["status"] == "CHANGED" for item in results)
    missing = sum(item["status"] == "MISSING" for item in results)
    unchanged = sum(item["status"] == "UNCHANGED" for item in results)
    lines = [
        "# World Source Synchronization Report",
        "",
        f"- World: `{manifest['world_id']}`",
        f"- Source: `{manifest['source_repository']}` @ `{manifest['source_ref']}`",
        f"- Source root: `{manifest.get('source_root', '.')}`",
        f"- Hash: `{manifest.get('hash_algorithm', 'git_blob_sha1')}`",
        "- Mode: **REPORT ONLY**",
        f"- Summary: {unchanged} unchanged, {changed} changed, {missing} missing",
        "",
        "## Source status",
        "",
        "| Status | Category | Source path | Baseline blob | Current blob |",
        "|---|---|---|---|---|",
    ]
    for item in results:
        lines.append(
            f"| {item['status']} | {item['category']} | `{item['path']}` | "
            f"`{item['baseline_blob_sha']}` | `{item['current_blob_sha'] or 'not found'}` |"
        )

    changed_items = [item for item in results if item["status"] == "CHANGED"]
    if changed_items:
        lines.extend(["", "## Public-source diffs", ""])
        for item in changed_items:
            if item["category"] == "private_governance":
                lines.extend([
                    f"### {item['path']}",
                    "",
                    "**REDACTED:** private-governance source changed. Its contents were not fetched or reproduced.",
                    "",
                ])
            else:
                lines.extend([
                    f"### {item['path']}",
                    "",
                    "Diff is informational only and does not authorize a canon update.",
                    "",
                ])
                if item["diff"]:
                    lines.extend(["````diff", item["diff"].rstrip(), "````", ""])
                else:
                    lines.extend(["No text diff available; manual review remains required.", ""])

    review_items = [item for item in results if item["status"] != "UNCHANGED"]
    if review_items:
        lines.extend(["## Creator approval ledger", ""])
        for item in review_items:
            lines.extend([
                f"### {item['path']}",
                "",
                "- Review status: **PENDING**",
                "- Decision: **NOT APPROVED**",
                "- Reviewer: UNASSIGNED",
                "- Reviewed at: UNRECORDED",
                "- Canon update authorized: **false**",
                "- Creator notes: PENDING",
                "",
            ])

    lines.extend([
        "## Governance",
        "",
        "- No source content was copied into a world package or changed by this audit.",
        "- Public-source diffs are review aids only; a separate explicit Creator approval is required before any indexed canon update.",
        "- Private-governance sources are hash-checked only. Their contents are not fetched, diffed, or reproduced.",
        "- Any MISSING item is BLOCKED pending source restoration or explicit Creator disposition.",
        "- Do not auto-retcon, silently advance versions, or overwrite the imported canon.",
        "",
    ])
    return "\n".join(lines)


def sync_sources(manifest_path: Path, report_path: Path, opener=None) -> dict:
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    if manifest.get("policy", {}).get("mode") != "report_only":
        raise ValueError("Source synchronization policy must remain report_only")
    results = compare_manifest(manifest, opener=opener)
    report = render_report(manifest, results)
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(report, encoding="utf-8")
    return {
        "world_id": manifest["world_id"],
        "checked": len(results),
        "changed": sum(x["status"] == "CHANGED" for x in results),
        "missing": sum(x["status"] == "MISSING" for x in results),
        "unchanged": sum(x["status"] == "UNCHANGED" for x in results),
        "report": str(report_path),
        "results": results,
    }


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Audit registered world sources without changing canon")
    parser.add_argument("--manifest", type=Path, default=Path("seeds/transmigration-phantom-kernel/source-manifest.json"))
    parser.add_argument("--report", type=Path, default=Path("outputs/phantom-kernel-source-sync-report.md"))
    args = parser.parse_args(argv)
    try:
        result = sync_sources(args.manifest, args.report)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    except (OSError, ValueError, KeyError, json.JSONDecodeError, URLError) as exc:
        print(f"Source audit failed: {type(exc).__name__}: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
