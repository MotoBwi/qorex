#!/bin/bash

# Set "chatgpt.cliExecutable": "/Users/<USERNAME>/code/qorex/scripts/debug-qorex.sh" in VSCode settings to always get the 
# latest qorex-rs binary when debugging Qorex Extension.


set -euo pipefail

QOREX_RS_DIR=$(realpath "$(dirname "$0")/../qorex-rs")
(cd "$QOREX_RS_DIR" && cargo run --quiet --bin qorex -- "$@")