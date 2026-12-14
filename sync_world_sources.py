"""Compare registered world-source blobs with their canonical GitHub branch.

This command is intentionally report-only: it never copies remote text into a
world package or changes canon. A Creator must review every changed/missing
source before any separate, explicit index update.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen


def github_contents_url(repository: str, path: str, ref: str) -> str:
    owner, name = repository.split("/", 1)
    encoded_path = quote(path.strip("/"), safe="/")
    return (
        f"https://api.github.com/repos/{owner}/{name}/contents/{encoded_path}?"
        f"{urlencode({'ref': ref})}"
    )


def fetch_remote_blob_sha(repository: str, path: str, ref: str, opener=None) -> str | None:
    opener = opener or urlopen
    request = Request(
        github_contents_url(repository, path, ref),
        headers={
            "Accept": "application/vnd.github+json",
            "User-Agent": "CinemaSwarm-world-source-auditor",
            **({"Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}"} if os.environ.get("GITHUB_TOKEN") else {}),
        },
    )
    try:
        with opener(request, timeout=30) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        if exc.code == 404:
            return None
        raise
    except URLError:
        raise
    if payload.get("type") != "file" or not isinstance(payload.get("sha"), str):
        raise ValueError(f"GitHub did not return a file/blob SHA for {path}")
    return payload["sha"]


def compare_manifest(manifest: dict, opener=None) -> list[dict[str, str]]:
    repository = manifest["source_repository"]
    ref = manifest["source_ref"]
    results = []
    for item in manifest["files"]:
        current = fetch_remote_blob_sha(repository, item["path"], ref, opener=opener)
        baseline = item["blob_sha"]
        if current is None:
            status = "MISSING"
        elif current == baseline:
            status = "UNCHANGED"
        else:
            status = "CHANGED"
        results.append({
            "path": item["path"],
            "category": item.get("category", "unclassified"),
            "baseline_blob_sha": baseline,
            "current_blob_sha": current or "",
            "status": status,
            "review": "NO_REVIEW" if status == "UNCHANGED" else "CREATOR_REVIEW_REQUIRED",
        })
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
        f"- Hash: `{manifest['hash_algorithm']}`",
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
    lines.extend([
        "",
        "## Governance",
        "",
        "- No source content was copied or changed by this audit.",
        "- Any CHANGED item requires Creator review and a canon-diff before updating the world index.",
        "- Any MISSING item is BLOCKED pending source restoration or explicit Creator disposition.",
        "- Do not auto-retcon, silently advance versions, or overwrite the imported canon.",
        "- Private governance sources remain private and must not be surfaced in public story output.",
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
    parser = argparse.ArgumentParser(description="Audit registered world source hashes without changing canon")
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
