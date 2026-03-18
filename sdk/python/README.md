# Qorex App Server Python SDK (Experimental)

Experimental Python SDK for `qorex app-server` JSON-RPC v2 over stdio, with a small default surface optimized for real scripts and apps.

The generated wire-model layer is currently sourced from the bundled v2 schema and exposed as Pydantic models with snake_case Python fields that serialize back to the app-server’s camelCase wire format.

## Install

```bash
cd sdk/python
python -m pip install -e .
```

Published SDK builds pin an exact `qorex-cli-bin` runtime dependency. For local
repo development, pass `AppServerConfig(qorex_bin=...)` to point at a local
build explicitly.

## Quickstart

```python
from qorex_app_server import Qorex, TextInput

with Qorex() as qorex:
    thread = qorex.thread_start(model="gpt-5")
    result = thread.turn(TextInput("Say hello in one sentence.")).run()
    print(result.text)
```

## Docs map

- Golden path tutorial: `docs/getting-started.md`
- API reference (signatures + behavior): `docs/api-reference.md`
- Common decisions and pitfalls: `docs/faq.md`
- Runnable examples index: `examples/README.md`
- Jupyter walkthrough notebook: `notebooks/sdk_walkthrough.ipynb`

## Examples

Start here:

```bash
cd sdk/python
python examples/01_quickstart_constructor/sync.py
python examples/01_quickstart_constructor/async.py
```

## Runtime packaging

The repo no longer checks `qorex` binaries into `sdk/python`.

Published SDK builds are pinned to an exact `qorex-cli-bin` package version,
and that runtime package carries the platform-specific binary for the target
wheel.

For local repo development, the checked-in `sdk/python-runtime` package is only
a template for staged release artifacts. Editable installs should use an
explicit `qorex_bin` override instead.

## Maintainer workflow

```bash
cd sdk/python
python scripts/update_sdk_artifacts.py generate-types
python scripts/update_sdk_artifacts.py \
  stage-sdk \
  /tmp/qorex-python-release/qorex-app-server-sdk \
  --runtime-version 1.2.3
python scripts/update_sdk_artifacts.py \
  stage-runtime \
  /tmp/qorex-python-release/qorex-cli-bin \
  /path/to/qorex \
  --runtime-version 1.2.3
```

This supports the CI release flow:

- run `generate-types` before packaging
- stage `qorex-app-server-sdk` once with an exact `qorex-cli-bin==...` dependency
- stage `qorex-cli-bin` on each supported platform runner with the same pinned runtime version
- build and publish `qorex-cli-bin` as platform wheels only; do not publish an sdist

## Compatibility and versioning

- Package: `qorex-app-server-sdk`
- Runtime package: `qorex-cli-bin`
- Current SDK version in this repo: `0.2.0`
- Python: `>=3.10`
- Target protocol: Qorex `app-server` JSON-RPC v2
- Recommendation: keep SDK and `qorex` CLI reasonably up to date together

## Notes

- `Qorex()` is eager and performs startup + `initialize` in the constructor.
- Use context managers (`with Qorex() as qorex:`) to ensure shutdown.
- For transient overload, use `qorex_app_server.retry.retry_on_overload`.
