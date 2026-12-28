# Grind Me Pls

[English](README.md) · [Русский](README.ru.md)

A Windows desktop app for Path of Exile 2: builds, gear, gems, the passive tree, prices, crafting, campaign help, a loot filter helper and an in-game overlay.

> **Beta.** Releases are published under [Releases](../../releases). The app can update itself from here.


## What it looks like

<p align="center"><img src="images/overview.png" alt="A build in one window: gear, gems, passive tree and calculation" width="800"></p>
<p align="center"><img src="images/tree.png" alt="Passive tree with ascendancies" width="800"></p>
<p align="center"><img src="images/share.png" alt="Share card of a build" width="800"></p>
<p align="center"><img src="images/progress.png" alt="Before and after: what every change gave you" width="800"></p>

## Install

Download and run the Windows installer ending in `-setup.exe` from [Releases](../../releases). For a portable copy, extract the full ZIP and keep `engine` beside `Grind Me Pls.exe`.

## Assistant and voice

AI is optional. Choose a connection in Assistant settings.

- **Your subscription** — install your provider’s command-line tool (CLI), such as Claude Code or Codex. Sign in through the terminal and select that CLI in the app. Access and limits depend on your plan.
- **API key** — use your own Anthropic, OpenAI, Google or xAI key. Your provider bills API usage separately.
- **Own LLM** — connect to an OpenAI-compatible server on your PC or home network.

Enable voice in overlay settings and use the assigned hotkey in game. Whisper transcribes speech on your PC. Audio is neither saved nor uploaded. Your selected assistant receives the text. End your phrase with “cancel” or “отмена” to cancel.

## Builds and feedback

Submit [community builds](builds) by pull request. Use [Issues](../../issues/new/choose) for bugs and ideas. We use `app` for the application and `builds` for character builds. See [contribution guidelines](CONTRIBUTING.md).

## Data and rights

Prices come from the GGG exchange and poe.ninja. Game data includes [RePoE](https://repoe-fork.github.io/poe2). Path of Building handles calculations. The app does not read game memory, control your character or make purchases.

Independent project. Neither affiliated with nor endorsed by Grinding Gear Games. [Application license](LICENSE) · [Builds and descriptions — MIT](builds/LICENSE).
