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

<p>An input method where pinyin and voice share one session, and the engines behind it are replaceable.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>Product Overview</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Docs</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Source</a>
</p>

</div>

---

## At a glance

- **One session.** Pinyin and voice are finished in the same input session, so you don't switch between the two input modes.
- **Replaceable backends.** The frontend only talks to the Gateway. Adding a backend means adding a container and registering it in the Gateway configuration.
- **Native frontends.** The frontend runs on the user's machine and is built natively wherever that is possible.
- **Contracts before implementations.** The frontend, the backends and the outbound data each have a language-independent contract.

## How it fits together

Native frontend → Gateway container → several backend containers (pinyin, voice). The Gateway aggregates, picks and ranks the results and hands them back to the frontend. Everything except the frontend is deployed as containers.

## Repositories

| Repository | What it holds |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | The product: protocol contracts, Gateway, backends and frontends. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | The documentation site, published at [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## License

Pinshuo repositories are released under Apache-2.0, see each repository's `LICENSE`.
