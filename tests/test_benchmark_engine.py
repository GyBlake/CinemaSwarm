import copy
import json
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

from benchmark_engine import build_plan, preflight_handoff, record_receipt, summarize, validate_plan


class BenchmarkTests(unittest.TestCase):
    def setUp(self):
        self.plan = build_plan("Higgsfield", "fixture-model", "fixture", 3)

    def raw(self, i, status="completed"):
        return {"attemptId": self.plan["attempts"][i]["attemptId"],
                "requestSha256": self.plan["requestSha256"], "provider": "Higgsfield",
                "model": "fixture-model", "jobId": f"fixture-{i}",
                "acceptedAt": "2026-12-31T20:00:00Z",
                "terminalAt": f"2026-12-31T20:00:0{i+1}Z",
                "status": status, "accepted": status == "completed",
                "rubric": dict(taskFidelity=20, continuity=20, technicalQuality=20, usability=20),
                "billed": {"unit": "Higgsfield credits", "amount": 5, "source": "synthetic fixture ledger"}}

    def test_plan_handoff_and_binding(self):
        handoff = preflight_handoff(self.plan)
        self.assertFalse(handoff["submissionAuthorized"])
        self.assertEqual(handoff["params"]["resolution"], "720p")
        self.assertEqual(handoff["params"]["duration"], 5)
        self.assertEqual(len({a["attemptId"] for a in self.plan["attempts"]}), 3)
        opened = preflight_handoff(build_plan("OpenArt", "fixture", "fixture"))
        self.assertEqual(opened["expectedUnit"], "OpenArt credits")
        with self.assertRaises(ValueError):
            preflight_handoff(build_plan("Unverified", "fixture", "fixture"))
        altered = copy.deepcopy(self.plan)
        altered["request"]["settings"]["resolution"] = "480p"
        with self.assertRaises(ValueError):
            validate_plan(altered)

    def test_incomplete_failed_and_duplicate_receipts(self):
        failed = record_receipt(self.plan,self.raw(0, "failed"))
        summary = summarize(self.plan,[failed])
        self.assertFalse(summary["comparable"])
        self.assertIsNone(summary["benchmark"])
        self.assertEqual(summary["qualityScore"],0)
        self.assertEqual(summary["billedTotal"]["amount"],5)
        self.assertIsNone(summary["costPerAcceptedAsset"])
        with self.assertRaises(ValueError):
            summarize(self.plan,[failed,failed])
        with self.assertRaises(ValueError):
            record_receipt(self.plan,self.raw(1))
        changed = self.raw(0, "failed")
        changed["requestSha256"]="different"
        with self.assertRaises(ValueError):
            record_receipt(self.plan,changed)

    @unittest.skipUnless(shutil.which("ffmpeg") and shutil.which("ffprobe"), "FFmpeg required")
    def test_real_file_probe_and_summary(self):
        # Synthetic original color clips, never represented as provider-generated.
        with tempfile.TemporaryDirectory() as directory:
            receipts=[]
            for i,color in enumerate(["red","green","blue"]):
                path=Path(directory)/f"{color}.mp4"
                subprocess.run(["ffmpeg","-v","error","-y","-f","lavfi","-i",
                                f"color=c={color}:s=720x1280:d=5:r=5",
                                "-c:v","libx264","-pix_fmt","yuv420p",str(path)],check=True)
                receipts.append(record_receipt(self.plan,self.raw(i),path))
            report=summarize(self.plan,receipts)
            self.assertTrue(report["comparable"])
            self.assertEqual(report["samples"],3)
            self.assertEqual(report["benchmark"]["p50LatencyMs"],2000)
            self.assertEqual(report["qualityScore"],80)
            self.assertEqual(report["acceptedYield"],1)
            self.assertEqual(report["costPerAcceptedAsset"],{"unit":"Higgsfield credits","amount":5})
            reused=copy.deepcopy(receipts)
            reused[1]["artifact"]=reused[0]["artifact"]
            with self.assertRaises(ValueError):
                summarize(self.plan,reused)
            unknown=copy.deepcopy(receipts)
            unknown[1]["billed"]=None
            self.assertIsNone(summarize(self.plan,unknown)["billedTotal"])
            bad=Path(directory)/"wrong.mp4"
            subprocess.run(["ffmpeg","-v","error","-y","-f","lavfi","-i",
                            "color=c=red:s=640x360:d=2:r=5","-c:v","libx264",str(bad)],check=True)
            with self.assertRaises(ValueError):
                record_receipt(self.plan,self.raw(0),bad)
            rejected=self.raw(0)
            rejected["accepted"]=False
            wrong=record_receipt(self.plan,rejected,bad)
            r=summarize(self.plan,[wrong,*receipts[1:]])
            self.assertEqual(r["technicalRejected"],1)
            self.assertFalse(r["comparable"])
            self.assertIsNone(r["benchmark"])


if __name__ == "__main__":
    unittest.main()
