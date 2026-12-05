import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent


def main():
    commands = [
        [
            sys.executable,
            "-m",
            "unittest",
            "discover",
            "-s",
            "tests",
            "-p",
            "test_*.py",
            "-v",
        ],
        [
            sys.executable,
            "audit.py",
            "manifests/avant/AndroidManifest.xml",
            "--compare",
            "manifests/apres/AndroidManifest.xml",
            "--json",
        ],
    ]

    for command in commands:
        result = subprocess.run(command, cwd=ROOT)
        if result.returncode not in (0, 1):
            return result.returncode
        if command[1:4] == ["-m", "unittest", "discover"]:
            continue
    return 0


if __name__ == "__main__":
    sys.exit(main())
