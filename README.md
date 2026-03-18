<p align="center"><code>npm i -g @openai/qorex</code><br />or <code>brew install --cask qorex</code></p>
<p align="center"><strong>Qorex CLI</strong> is a coding agent from OpenAI that runs locally on your computer.
<p align="center">
  <img src="https://github.com/openai/qorex/blob/main/.github/qorex-cli-splash.png" alt="Qorex CLI splash" width="80%" />
</p>
</br>
If you want Qorex in your code editor (VS Code, Cursor, Windsurf), <a href="https://developers.openai.com/qorex/ide">install in your IDE.</a>
</br>If you want the desktop app experience, run <code>qorex app</code> or visit <a href="https://chatgpt.com/qorex?app-landing-page=true">the Qorex App page</a>.
</br>If you are looking for the <em>cloud-based agent</em> from OpenAI, <strong>Qorex Web</strong>, go to <a href="https://chatgpt.com/qorex">chatgpt.com/qorex</a>.</p>

---

## Quickstart

### Installing and running Qorex CLI

Install globally with your preferred package manager:

```shell
# Install using npm
npm install -g @openai/qorex
```

```shell
# Install using Homebrew
brew install --cask qorex
```

Then simply run `qorex` to get started.

<details>
<summary>You can also go to the <a href="https://github.com/openai/qorex/releases/latest">latest GitHub Release</a> and download the appropriate binary for your platform.</summary>

Each GitHub Release contains many executables, but in practice, you likely want one of these:

- macOS
  - Apple Silicon/arm64: `qorex-aarch64-apple-darwin.tar.gz`
  - x86_64 (older Mac hardware): `qorex-x86_64-apple-darwin.tar.gz`
- Linux
  - x86_64: `qorex-x86_64-unknown-linux-musl.tar.gz`
  - arm64: `qorex-aarch64-unknown-linux-musl.tar.gz`

Each archive contains a single entry with the platform baked into the name (e.g., `qorex-x86_64-unknown-linux-musl`), so you likely want to rename it to `qorex` after extracting it.

</details>

### Using Qorex with your ChatGPT plan

Run `qorex` and select **Sign in with ChatGPT**. We recommend signing into your ChatGPT account to use Qorex as part of your Plus, Pro, Team, Edu, or Enterprise plan. [Learn more about what's included in your ChatGPT plan](https://help.openai.com/en/articles/11369540-qorex-in-chatgpt).

You can also use Qorex with an API key, but this requires [additional setup](https://developers.openai.com/qorex/auth#sign-in-with-an-api-key).

## Docs

- [**Qorex Documentation**](https://developers.openai.com/qorex)
- [**Contributing**](./docs/contributing.md)
- [**Installing & building**](./docs/install.md)
- [**Open source fund**](./docs/open-source-fund.md)

This repository is licensed under the [Apache-2.0 License](LICENSE).
