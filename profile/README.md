<div align="center">

<img src="./assets/logo.svg" alt="Pinshuo" width="96" />

# Pinshuo(拼说)

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-Hant.md">繁體中文</a> ·
  <a href="./README.ja-JP.md">日本語</a> ·
  <a href="./README.ko-KR.md">한국어</a> ·
  <a href="./README.de-DE.md">Deutsch</a> ·
  <a href="./README.fr-FR.md">Français</a> ·
  <a href="./README.es-ES.md">Español</a> ·
  <a href="./README.pt-BR.md">Português (Brasil)</a> ·
  <a href="./README.ru-RU.md">Русский</a>
</p>

<p><strong>One session for pinyin and voice. Swap the engines behind it.</strong></p>

<p>Pinyin and voice share one input session. Pinshuo asks the engines you choose at the same time and puts the most likely result first. Swap engines, or add your own.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/download/"><strong>Download and Install</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/">Product Overview</a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Docs</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Source</a>
</p>

<p>Voice works on Linux today. Windows has pinyin only; macOS is planned.</p>

</div>

---

![Pinshuo cross-section: keys and voice come in, share one session, and land in the app you are using.](./assets/org-session.en.avif)

## At a glance

- **One session.** Pinyin and voice are finished in the same input session, so you don't switch between the two input modes.
- **Replaceable backends.** The frontend only talks to the Gateway. Adding a backend means adding a container and registering it in the Gateway configuration.
- **Native frontends.** The frontend runs on the user's machine and is built natively wherever that is possible.
- **Contracts before implementations.** The frontend, the backends and the outbound data each have a language-independent contract.

## How it fits together

Native frontend → Gateway container → several backend containers (pinyin, voice). The Gateway aggregates, picks and ranks the results and hands them back to the frontend. Everything except the frontend is deployed as containers.

![Pinshuo architecture: native frontend, Gateway, and swappable backend containers for pinyin and voice.](./assets/org-architecture.en.avif)

![Several engines at once: pinyin results fused into one candidate list; voice results merged, or put to a choice card.](./assets/org-multi.en.avif)

## FAQ

**Why containerize an input method?**

The Gateway and the backend engines run as containers; the frontend stays native because it plugs into your system's input method framework. That lets you swap an engine without touching the frontend, keeps a failing engine from stalling typing (health checks, timeout fallback, reconnection), and lets backends sit on this machine, the LAN or a remote host. The price: rootless podman, extra memory, and a few extra milliseconds per key ([measured once, on one machine](https://pinshuo.hagicode.com/en-US/compare/measurements/): about 3.4 to 4.5 ms for the engine part).

**How does Pinshuo mini differ from the full Pinshuo?**

[Pinshuo mini](https://github.com/Pinshuo-org/pinshuo-mini) is the trimmed-down version: pinyin only, one pinyin backend at a time (Wanxiang by default), candidates in each framework's own window, no UI helper process, and still a trial version. The full Pinshuo puts pinyin and voice in one session, lets each use several engines at once with the best result picked, and has a UI helper that draws candidate cards and the voice panel. The mini protocol is a subset of the full one, and the two can be installed side by side.

**Which one should I install?**

Voice input or several engines at once: the full Pinshuo (voice is on Linux only for now). Pinyin only, or to see what "frontend and engine apart" looks like: Pinshuo mini. Just one good Wanxiang pinyin: install Wanxiang directly, which is simpler and more mature.

More answers: [FAQ](https://pinshuo.hagicode.com/en-US/faq/) · [Pinshuo mini vs. installing Wanxiang directly](https://pinshuo.hagicode.com/en-US/compare/).

## Repositories

| Repository | What it holds |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | The product: protocol contracts, Gateway, backends and frontends. |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | The trimmed-down version: pinyin only, one Wanxiang backend, no voice and no UI helper. |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Rime candidate-window themes for Weasel (Windows), Squirrel (macOS) and fcitx5-rime (Linux), in Pinshuo's colours. |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | Packaging and release scripts for every channel, independent of the CI platform. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | The documentation site, published at [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Support and license

Questions and bugs: [Issues](https://github.com/Pinshuo-org/pinshuo/issues). Every release, with checksums: [Releases](https://github.com/Pinshuo-org/pinshuo/releases).

Pinshuo repositories are released under Apache-2.0, see each repository's `LICENSE`.
