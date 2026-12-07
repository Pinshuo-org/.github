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

<p><strong>Eine Sitzung für Pinyin und Sprache. Die Engines dahinter sind austauschbar.</strong></p>

<p>Eine Eingabemethode, bei der Pinyin und Sprache eine Sitzung teilen und die Engines dahinter austauschbar sind.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>Produktübersicht</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Dokumentation</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Quellcode</a>
</p>

</div>

---

## Auf einen Blick

- **Eine Sitzung.** Pinyin und Sprache werden in derselben Eingabesitzung abgeschlossen, ein Wechsel zwischen beiden Eingabearten ist nicht nötig.
- **Austauschbare Backends.** Das Frontend spricht nur mit dem Gateway. Ein neues Backend bedeutet einen neuen Container, der in der Gateway-Konfiguration eingetragen wird.
- **Native Frontends.** Das Frontend läuft auf dem Rechner der Nutzer und wird, wo immer möglich, nativ umgesetzt.
- **Verträge vor Implementierungen.** Frontend, Backends und ausgehende Daten haben jeweils einen sprachunabhängigen Vertrag.

## Wie alles zusammenspielt

Natives Frontend → Gateway-Container → mehrere Backend-Container (Pinyin, Sprache). Das Gateway fasst die Ergebnisse zusammen, wählt aus, sortiert sie und gibt sie ans Frontend zurück. Alles außer dem Frontend wird als Container bereitgestellt.

## Repositories

| Repository | Inhalt |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | Das Produkt: Protokollverträge, Gateway, Backends und Frontends. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | Die Dokumentationsseite, veröffentlicht unter [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Lizenz

Die Pinshuo-Repositories stehen unter Apache-2.0, siehe die `LICENSE` des jeweiligen Repositorys.
