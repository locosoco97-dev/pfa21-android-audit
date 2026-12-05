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


class AuditTests(unittest.TestCase):
    def test_four_controls_are_available(self):
        results = audit_module.audit(ROOT / "manifests" / "avant" / "AndroidManifest.xml")
        self.assertEqual(len(results), 4)

    def test_before_transfer_activity_fails_c2(self):
        results = audit_module.audit(ROOT / "manifests" / "avant" / "AndroidManifest.xml")
        c2 = next(result for result in results if result["id"] == "C2")
        self.assertEqual(c2["state"], "FAIL")

    def test_after_transfer_activity_passes_c2(self):
        results = audit_module.audit(ROOT / "manifests" / "apres" / "AndroidManifest.xml")
        c2 = next(result for result in results if result["id"] == "C2")
        self.assertEqual(c2["state"], "PASS")

    def test_c1_c3_c4_pass_in_both_manifests(self):
        for variant in ("avant", "apres"):
            results = audit_module.audit(ROOT / "manifests" / variant / "AndroidManifest.xml")
            states = {result["id"]: result["state"] for result in results}
            self.assertEqual(states["C1"], "PASS")
            self.assertEqual(states["C3"], "PASS")
            self.assertEqual(states["C4"], "PASS")

    def test_missing_file_returns_audit_error(self):
        with self.assertRaises(audit_module.AuditError):
            audit_module.audit(ROOT / "manifests" / "missing.xml")

    def test_dtd_is_rejected(self):
        path = ROOT / "tests" / "unsafe.xml"
        path.write_text("<!DOCTYPE manifest [<!ENTITY x 'test'>]><manifest/>", encoding="utf-8")
        try:
            with self.assertRaises(audit_module.AuditError):
                audit_module.audit(path)
        finally:
            path.unlink()

    def test_before_cli_returns_fail_code_and_after_returns_zero(self):
        before = subprocess.run(
            [sys.executable, str(ROOT / "audit.py"), str(ROOT / "manifests" / "avant" / "AndroidManifest.xml")],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        after = subprocess.run(
            [sys.executable, str(ROOT / "audit.py"), str(ROOT / "manifests" / "apres" / "AndroidManifest.xml")],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )

        self.assertEqual(before.returncode, 1)
        self.assertEqual(after.returncode, 0)

    def test_missing_cli_file_returns_error_code_two(self):
        process = subprocess.run(
            [sys.executable, str(ROOT / "audit.py"), str(ROOT / "manifests" / "missing.xml")],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )

        self.assertEqual(process.returncode, 2)
        self.assertIn("Fichier introuvable", process.stderr)

    def test_compare_json_is_valid(self):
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
        self.assertEqual(len(payload["controls"]), 4)
        self.assertEqual(len(payload["compare"]["controls"]), 4)


if __name__ == "__main__":
    unittest.main()
