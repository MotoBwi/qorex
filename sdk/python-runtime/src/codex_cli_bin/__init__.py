from __future__ import annotations

import os
from pathlib import Path

PACKAGE_NAME = "qorex-cli-bin"


def bundled_qorex_path() -> Path:
    exe = "qorex.exe" if os.name == "nt" else "qorex"
    path = Path(__file__).resolve().parent / "bin" / exe
    if not path.is_file():
        raise FileNotFoundError(
            f"{PACKAGE_NAME} is installed but missing its packaged qorex binary at {path}"
        )
    return path


__all__ = ["PACKAGE_NAME", "bundled_qorex_path"]
