# Qorex CLI (Rust Implementation)

We provide Qorex CLI as a standalone, native executable to ensure a zero-dependency install.

## Installing Qorex

Today, the easiest way to install Qorex is via `npm`:

```shell
npm i -g @openai/qorex
qorex
```

You can also install via Homebrew (`brew install --cask qorex`) or download a platform-specific release directly from our [GitHub Releases](https://github.com/openai/qorex/releases).

## Documentation quickstart

- First run with Qorex? Start with [`docs/getting-started.md`](../docs/getting-started.md) (links to the walkthrough for prompts, keyboard shortcuts, and session management).
- Want deeper control? See [`docs/config.md`](../docs/config.md) and [`docs/install.md`](../docs/install.md).

## What's new in the Rust CLI

The Rust implementation is now the maintained Qorex CLI and serves as the default experience. It includes a number of features that the legacy TypeScript CLI never supported.

### Config

Qorex supports a rich set of configuration options. Note that the Rust CLI uses `config.toml` instead of `config.json`. See [`docs/config.md`](../docs/config.md) for details.

### Model Context Protocol Support

#### MCP client

Qorex CLI functions as an MCP client that allows the Qorex CLI and IDE extension to connect to MCP servers on startup. See the [`configuration documentation`](../docs/config.md#connecting-to-mcp-servers) for details.

#### MCP server (experimental)

Qorex can be launched as an MCP _server_ by running `qorex mcp-server`. This allows _other_ MCP clients to use Qorex as a tool for another agent.

Use the [`@modelcontextprotocol/inspector`](https://github.com/modelcontextprotocol/inspector) to try it out:

```shell
npx @modelcontextprotocol/inspector qorex mcp-server
```

Use `qorex mcp` to add/list/get/remove MCP server launchers defined in `config.toml`, and `qorex mcp-server` to run the MCP server directly.

### Notifications

You can enable notifications by configuring a script that is run whenever the agent finishes a turn. The [notify documentation](../docs/config.md#notify) includes a detailed example that explains how to get desktop notifications via [terminal-notifier](https://github.com/julienXX/terminal-notifier) on macOS. When Qorex detects that it is running under WSL 2 inside Windows Terminal (`WT_SESSION` is set), the TUI automatically falls back to native Windows toast notifications so approval prompts and completed turns surface even though Windows Terminal does not implement OSC 9.

### `qorex exec` to run Qorex programmatically/non-interactively

To run Qorex non-interactively, run `qorex exec PROMPT` (you can also pass the prompt via `stdin`) and Qorex will work on your task until it decides that it is done and exits. Output is printed to the terminal directly. You can set the `RUST_LOG` environment variable to see more about what's going on.
Use `qorex exec --ephemeral ...` to run without persisting session rollout files to disk.

### Experimenting with the Qorex Sandbox

To test to see what happens when a command is run under the sandbox provided by Qorex, we provide the following subcommands in Qorex CLI:

```
# macOS
qorex sandbox macos [--full-auto] [--log-denials] [COMMAND]...

# Linux
qorex sandbox linux [--full-auto] [COMMAND]...

# Windows
qorex sandbox windows [--full-auto] [COMMAND]...

# Legacy aliases
qorex debug seatbelt [--full-auto] [--log-denials] [COMMAND]...
qorex debug landlock [--full-auto] [COMMAND]...
```

### Selecting a sandbox policy via `--sandbox`

The Rust CLI exposes a dedicated `--sandbox` (`-s`) flag that lets you pick the sandbox policy **without** having to reach for the generic `-c/--config` option:

```shell
# Run Qorex with the default, read-only sandbox
qorex --sandbox read-only

# Allow the agent to write within the current workspace while still blocking network access
qorex --sandbox workspace-write

# Danger! Disable sandboxing entirely (only do this if you are already running in a container or other isolated env)
qorex --sandbox danger-full-access
```

The same setting can be persisted in `~/.qorex/config.toml` via the top-level `sandbox_mode = "MODE"` key, e.g. `sandbox_mode = "workspace-write"`.
In `workspace-write`, Qorex also includes `~/.qorex/memories` in its writable roots so memory maintenance does not require an extra approval.

## Code Organization

This folder is the root of a Cargo workspace. It contains quite a bit of experimental code, but here are the key crates:

- [`core/`](./core) contains the business logic for Qorex. Ultimately, we hope this to be a library crate that is generally useful for building other Rust/native applications that use Qorex.
- [`exec/`](./exec) "headless" CLI for use in automation.
- [`tui/`](./tui) CLI that launches a fullscreen TUI built with [Ratatui](https://ratatui.rs/).
- [`cli/`](./cli) CLI multitool that provides the aforementioned CLIs via subcommands.

If you want to contribute or inspect behavior in detail, start by reading the module-level `README.md` files under each crate and run the project workspace from the top-level `qorex-rs` directory so shared config, features, and build scripts stay aligned.
