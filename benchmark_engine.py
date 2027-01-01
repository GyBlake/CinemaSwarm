"""Reproducible, offline CinemaSwarm benchmark planning and evidence capture.

Nothing here calls a paid provider, downloads media, or treats operator-supplied
receipts as authenticated provider responses. Keep receipts and assets private.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import statistics
import subprocess
from datetime import datetime, timezone
from pathlib import Path

from production_engine import probe, sha

CASE_PATH = Path(__file__).resolve().parent / "benchmarks" / "video-v1.json"
RUBRIC = ("taskFidelity", "continuity", "technicalQuality", "usability")


def digest(data):
    return hashlib.sha256(json.dumps(data, sort_keys=True, separators=(",", ":"),
                                     ensure_ascii=False, allow_nan=False).encode()).hexdigest()


def load_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def now_iso():
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def parse_time(value):
    if not isinstance(value, str) or not value.endswith("Z"):
        raise ValueError("Use an explicit UTC timestamp ending in Z")
    return datetime.fromisoformat(value[:-1] + "+00:00")


def string(value, label):
    if not isinstance(value, str) or not value.strip() or len(value) > 300:
        raise ValueError(f"Missing or invalid {label}")
    return value.strip()


def amount(value):
    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:
        raise ValueError("Cost must be a finite nonnegative number")
    return value


def build_plan(provider, model, run_id, samples=3):
    case = load_json(CASE_PATH)
    provider = string(provider, "provider")
    model = string(model, "exact model ID")
    run_id = string(run_id, "experiment ID")
    if type(samples) is not int or not 1 <= samples <= 20:
        raise ValueError("Plan 1-20 independent attempts")
    req = {"suite": case["suite"], "caseId": case["caseId"], "caseSha256": digest(case),
           "provider": provider, "model": model, "prompt": case["prompt"],
           "settings": case["settings"]}
    key = digest(req)
    attempts = [{"attemptId": digest({"runId": run_id, "requestSha256": key, "index": i}),
                 "index": i} for i in range(1, samples + 1)]
    return {"format": "cinemaswarm-benchmark-plan-v1", "runId": run_id, "request": req,
            "requestSha256": key, "attempts": attempts, "minimumSamples": case["minimumSamples"],
            "authorization": "not-authorized", "createdAt": now_iso()}


def validate_plan(plan):
    if plan.get("format") != "cinemaswarm-benchmark-plan-v1":
        raise ValueError("Invalid benchmark plan")
    expected = build_plan(plan["request"]["provider"], plan["request"]["model"],
                          plan["runId"], len(plan["attempts"]))
    for key in ("request", "requestSha256", "attempts", "minimumSamples", "authorization"):
        if plan.get(key) != expected[key]:
            raise ValueError(f"Plan differs from canonical experiment: {key}")
    return plan


def preflight_handoff(plan):
    """Compile quote-only connector arguments; preserve provider-specific units."""
    validate_plan(plan)
    request = plan["request"]
    settings = request["settings"]
    if request["provider"].casefold() == "higgsfield":
        return {"tool": "estimate_video_cost", "params": {
            "model": request["model"], "prompt": request["prompt"],
            "duration": settings["durationSeconds"], "aspect_ratio": settings["aspectRatio"],
            "resolution": settings["resolution"], "generate_audio": settings["generateAudio"],
            "count": 1}, "expectedUnit": "Higgsfield credits", "submissionAuthorized": False}
    if request["provider"].casefold() == "openart":
        return {"tool": "openart_model_list", "mode": "text2video",
                "models": [request["model"]], "params": {
                    "duration": settings["durationSeconds"], "aspectRatio": settings["aspectRatio"],
                    "resolution": settings["resolution"], "generateAudio": settings["generateAudio"],
                    "videoCount": 1},
                "expectedUnit": "OpenArt credits", "submissionAuthorized": False}
    raise ValueError("No verified quote-only handoff for this provider")


def inspect_artifact(media, settings):
    """Probe local bytes; retain technical rejection rather than hiding failures."""
    path = Path(media)
    if not path.is_file():
        raise ValueError("Local artifact is missing")
    result = {"sha256": sha(path), "bytes": path.stat().st_size,
              "durationSeconds": None, "width": None, "height": None,
              "audioStream": None, "technicalPass": False, "issues": []}
    try:
        info = probe(path)
        streams = info["streams"]
        video = [s for s in streams if s["codec_type"] == "video"]
        if len(video) != 1:
            result["issues"].append("Expected one video stream")
        if video:
            result["width"], result["height"] = video[0].get("width"), video[0].get("height")
        seconds = float(info["format"]["duration"])
        if math.isfinite(seconds):
            result["durationSeconds"] = seconds
        if result["durationSeconds"] is None or abs(seconds-settings["durationSeconds"]) > .2:
            result["issues"].append("Artifact duration differs from benchmark")
        if (result["width"], result["height"]) != (settings["width"], settings["height"]):
            result["issues"].append("Artifact dimensions differ from benchmark")
        result["audioStream"] = any(s["codec_type"] == "audio" for s in streams)
        if result["audioStream"] != settings["generateAudio"]:
            result["issues"].append("Artifact audio stream differs from benchmark")
    except (subprocess.CalledProcessError, ValueError, KeyError, TypeError):
        result["issues"].append("Media probe could not read a valid artifact")
    result["technicalPass"] = not result["issues"]
    return result


def validate_rubric(scores):
    if not isinstance(scores, dict) or set(scores) != set(RUBRIC):
        raise ValueError("All four rubric dimensions are required")
    if any(type(v) not in (int, float) or not math.isfinite(v) or not 0 <= v <= 25
           for v in scores.values()):
        raise ValueError("Rubric dimensions must be scored 0-25")
    return dict(scores)


def record_receipt(plan, raw, media=None):
    """Import one operator-provided terminal receipt, inspecting actual local media."""
    validate_plan(plan)
    attempt = raw.get("attemptId")
    if attempt not in {a["attemptId"] for a in plan["attempts"]}:
        raise ValueError("Unknown attempt")
    if raw.get("requestSha256") != plan["requestSha256"]:
        raise ValueError("Receipt belongs to a different request")
    for key in ("provider", "model"):
        if raw.get(key) != plan["request"][key]:
            raise ValueError(f"Receipt {key} mismatch")
    job = string(raw.get("jobId"), "provider job ID")
    started = parse_time(raw.get("acceptedAt"))
    ended = parse_time(raw.get("terminalAt"))
    latency = (ended - started).total_seconds() * 1000
    if latency <= 0:
        raise ValueError("Terminal timestamp must follow accept timestamp")
    status = raw.get("status")
    if status not in ("completed", "failed"):
        raise ValueError("Only terminal receipts can be recorded")
    billed = raw.get("billed")
    if billed is not None:
        unit = string(billed.get("unit"), "billed cost unit")
        expected = {"higgsfield": "Higgsfield credits", "openart": "OpenArt credits"}.get(raw["provider"].casefold())
        if expected and unit not in (expected, "USD"):
            raise ValueError("Cost unit differs from provider")
        billed = {"unit": unit, "amount": amount(billed.get("amount")),
                  "source": string(billed.get("source"), "actual cost evidence")}
    if status == "completed":
        if media is None:
            raise ValueError("Completed job requires local artifact bytes")
        artifact = inspect_artifact(media, plan["request"]["settings"])
        scores = validate_rubric(raw.get("rubric"))
        accepted = raw.get("accepted")
        if type(accepted) is not bool:
            raise ValueError("Human acceptance decision is required")
        if not artifact["technicalPass"] and accepted:
            raise ValueError("Technically rejected artifact cannot be accepted")
    else:
        if media is not None or raw.get("accepted") is True:
            raise ValueError("Failed job cannot be accepted or carry completed media")
        artifact = None
        scores = {key: 0 for key in RUBRIC}
        accepted = False
    return {"format": "cinemaswarm-benchmark-receipt-v1", "attemptId": attempt,
            "requestSha256": plan["requestSha256"], "provider": raw["provider"],
            "model": raw["model"], "jobId": job, "acceptedAt": raw["acceptedAt"],
            "terminalAt": raw["terminalAt"], "latencyMs": latency, "status": status,
            "artifact": artifact, "rubric": scores, "qualityScore": sum(scores.values()),
            "accepted": accepted, "billed": billed,
            "origin": "operator-supplied terminal receipt; local artifact probed"}


def summarize(plan, receipts):
    validate_plan(plan)
    if not isinstance(receipts, list):
        raise ValueError("Receipt collection must be an array")
    attempts = {a["attemptId"] for a in plan["attempts"]}
    seen, jobs, hashes = set(), set(), set()
    scored, success_latency, billed = [], [], []
    accepted = 0
    technical_rejected = 0
    for r in receipts:
        if (r.get("format") != "cinemaswarm-benchmark-receipt-v1"
                or r.get("requestSha256") != plan["requestSha256"]
                or r.get("provider") != plan["request"]["provider"]
                or r.get("model") != plan["request"]["model"]
                or r.get("attemptId") not in attempts):
            raise ValueError("Receipt not bound to this plan")
        job = string(r.get("jobId"), "job ID")
        if r["attemptId"] in seen or job in jobs:
            raise ValueError("Duplicate attempt or job ID")
        seen.add(r["attemptId"])
        jobs.add(job)
        scores = validate_rubric(r.get("rubric"))
        if sum(scores.values()) != r.get("qualityScore"):
            raise ValueError("Quality score does not equal rubric")
        latency = (parse_time(r["terminalAt"]) - parse_time(r["acceptedAt"])).total_seconds()*1000
        if latency <= 0 or latency != r.get("latencyMs"):
            raise ValueError("Receipt latency mismatch")
        if r["status"] == "completed":
            artifact = r.get("artifact")
            if not isinstance(artifact, dict) or not isinstance(artifact.get("sha256"), str) or len(artifact["sha256"]) != 64:
                raise ValueError("Missing artifact evidence")
            if artifact["sha256"] in hashes:
                raise ValueError("Reused artifact cannot count as an independent sample")
            hashes.add(artifact["sha256"])
            settings = plan["request"]["settings"]
            conforms = ((artifact.get("width"), artifact.get("height")) == (settings["width"], settings["height"])
                        and type(artifact.get("durationSeconds")) in (int, float)
                        and math.isfinite(artifact["durationSeconds"])
                        and abs(artifact["durationSeconds"]-settings["durationSeconds"]) <= .2
                        and artifact.get("audioStream") == settings["generateAudio"])
            if artifact.get("technicalPass") is True:
                if not conforms or artifact.get("issues"):
                    raise ValueError("Technical pass conflicts with artifact metadata")
            elif artifact.get("technicalPass") is False and artifact.get("issues") and not r.get("accepted"):
                technical_rejected += 1
            else:
                raise ValueError("Invalid technical rejection")
            success_latency.append(latency)
        elif r["status"] != "failed" or any(scores.values()) or r.get("artifact") is not None or r.get("accepted"):
            raise ValueError("Invalid failed receipt")
        if type(r.get("accepted")) is not bool:
            raise ValueError("Missing human QA acceptance")
        accepted += int(r["accepted"])
        scored.append(sum(scores.values()))
        if r.get("billed") is not None:
            billed.append((string(r["billed"]["unit"], "cost unit"), amount(r["billed"]["amount"])))
    # Never infer an actual cost from the quote or convert provider credits to USD.
    units = {u for u, _ in billed}
    total = sum(v for _, v in billed) if len(billed) == len(receipts) and len(units) == 1 else None
    quality = statistics.mean(scored) if scored else None
    p50 = statistics.median(success_latency) if success_latency else None
    complete = len(seen) == len(attempts) and len(seen) >= plan["minimumSamples"]
    comparable = complete and len(success_latency) == len(seen) and technical_rejected == 0
    settings = plan["request"]["settings"]
    route_request = {"task": "video", "outputType": "video", "aspectRatio": settings["aspectRatio"],
                     "durationSeconds": settings["durationSeconds"], "resolution": settings["resolution"],
                     "referenceKinds": {}}
    return {"format": "cinemaswarm-benchmark-summary-v1", "suite": plan["request"]["suite"],
            "caseSha256": plan["request"]["caseSha256"], "requestSha256": plan["requestSha256"],
            "provider": plan["request"]["provider"], "model": plan["request"]["model"],
            "planned": len(attempts), "samples": len(seen), "completed": len(success_latency),
            "failed": len(seen)-len(success_latency), "technicalRejected": technical_rejected, "accepted": accepted,
            "qualityScore": quality, "p50CompletedLatencyMs": p50,
            "acceptedYield": accepted/len(seen) if seen else None,
            "billedTotal": {"unit": next(iter(units)), "amount": total} if total is not None else None,
            "costPerAcceptedAsset": {"unit": next(iter(units)), "amount": total/accepted} if total is not None and accepted else None,
            "comparable": comparable, "status": "comparable-operator-evidence" if comparable else "incomplete-or-failed",
            "benchmark": {"suite": plan["request"]["suite"], "request": route_request, "source": "CinemaSwarm benchmark report " + digest(receipts),
                          "measuredAt": max((r["terminalAt"] for r in receipts), key=parse_time),
                          "samples": len(seen), "qualityScore": quality, "p50LatencyMs": p50} if comparable else None,
            "executionAuthorized": False, "note": "Human-rated quality and operator-supplied job data; no independent provider authentication."}


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    sub = cli.add_subparsers(dest="command", required=True)
    p = sub.add_parser("plan")
    for name in ("provider", "model", "run-id"):
        p.add_argument("--" + name, required=True)
    p.add_argument("--samples", type=int, default=3)
    p = sub.add_parser("handoff")
    p.add_argument("--plan", required=True)
    p = sub.add_parser("record")
    p.add_argument("--plan", required=True)
    p.add_argument("--receipt", required=True)
    p.add_argument("--media")
    p = sub.add_parser("summarize")
    p.add_argument("--plan", required=True)
    p.add_argument("--receipts", required=True)
    args = cli.parse_args()
    if args.command == "plan":
        result = build_plan(args.provider,args.model,args.run_id,args.samples)
    elif args.command == "handoff":
        result = preflight_handoff(load_json(args.plan))
    elif args.command == "record":
        result = record_receipt(load_json(args.plan),load_json(args.receipt),args.media)
    else:
        result = summarize(load_json(args.plan),load_json(args.receipts))
    print(json.dumps(result, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
