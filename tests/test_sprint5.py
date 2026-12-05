import importlib.util
import json
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("audit", ROOT / "audit.py")
audit_module = importlib.util.module_from_spec(SPEC)
sys.modules["audit"] = audit_module
SPEC.loader.exec_module(audit_module)


class Sprint5AcceptanceTests(unittest.TestCase):
    def control(self, variant, control_id):
        manifest = ROOT / "manifests" / variant / "AndroidManifest.xml"
        return next(
            result
            for result in audit_module.audit(manifest)
            if result["id"] == control_id
        )

    def test_t1_before_variant_is_rejected_by_c2(self):
        """T1 : le manifeste avant doit produire C2=FAIL."""
        c2 = self.control("avant", "C2")
        self.assertEqual(c2["state"], "FAIL")

    def test_t2_after_variant_is_accepted_by_c2(self):
        """T2 : le manifeste après doit produire C2=PASS."""
        c2 = self.control("apres", "C2")
        self.assertEqual(c2["state"], "PASS")

    def test_t3_json_comparison_is_reproducible(self):
        """T3 : la comparaison doit produire un JSON contenant les deux variantes."""
        process = subprocess.run(
            [
                sys.executable,
                str(ROOT / "audit.py"),
                str(ROOT / "manifests" / "avant" / "AndroidManifest.xml"),
                "--compare",
                str(ROOT / "manifests" / "apres" / "AndroidManifest.xml"),
                "--json",
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )

        payload = json.loads(process.stdout)
        before_c2 = next(
            item for item in payload["controls"] if item["id"] == "C2"
        )
        after_c2 = next(
            item for item in payload["compare"]["controls"] if item["id"] == "C2"
        )
        self.assertEqual(before_c2["state"], "FAIL")
        self.assertEqual(after_c2["state"], "PASS")


if __name__ == "__main__":
    unittest.main()
