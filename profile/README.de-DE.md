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

![Pinshuo im Querschnitt: Tastatur und Sprache laufen in einer Sitzung zusammen und landen in der App, die Sie gerade benutzen.](./assets/org-session.en.avif)

## Auf einen Blick

- **Eine Sitzung.** Pinyin und Sprache werden in derselben Eingabesitzung abgeschlossen, ein Wechsel zwischen beiden Eingabearten ist nicht nötig.
- **Austauschbare Backends.** Das Frontend spricht nur mit dem Gateway. Ein neues Backend bedeutet einen neuen Container, der in der Gateway-Konfiguration eingetragen wird.
- **Native Frontends.** Das Frontend läuft auf dem Rechner der Nutzer und wird, wo immer möglich, nativ umgesetzt.
- **Verträge vor Implementierungen.** Frontend, Backends und ausgehende Daten haben jeweils einen sprachunabhängigen Vertrag.

## Wie alles zusammenspielt

Natives Frontend → Gateway-Container → mehrere Backend-Container (Pinyin, Sprache). Das Gateway fasst die Ergebnisse zusammen, wählt aus, sortiert sie und gibt sie ans Frontend zurück. Alles außer dem Frontend wird als Container bereitgestellt.

![Pinshuo-Architektur: natives Frontend, Gateway und austauschbare Backend-Container für Pinyin und Sprache.](./assets/org-architecture.en.avif)

![Mehrere Engines gleichzeitig: Pinyin-Ergebnisse werden zu einer Kandidatenliste verschmolzen; Sprachergebnisse werden zusammengeführt oder per Auswahlkarte entschieden.](./assets/org-multi.en.avif)

## Häufige Fragen

**Warum eine Eingabemethode containerisieren?**

Das Gateway und die Backend-Engines laufen als Container; das Frontend bleibt nativ, weil es sich in das Eingabemethoden-Framework Ihres Systems einklinkt. So lässt sich eine Engine austauschen, ohne das Frontend anzufassen, eine ausfallende Engine hält das Tippen nicht auf (Health-Checks, Timeout-Fallback, Wiederverbindung), und Backends können auf diesem Rechner, im LAN oder entfernt laufen. Der Preis: rootless podman, zusätzlicher Arbeitsspeicher und einige Millisekunden mehr pro Taste (einmal auf einem Rechner gemessen: etwa 3,4 bis 4,5 ms für den Engine-Teil).

**Wie unterscheidet sich Pinshuo mini vom vollständigen Pinshuo?**

[Pinshuo mini](https://github.com/Pinshuo-org/pinshuo-mini) ist die abgespeckte Version: nur Pinyin, jeweils ein Pinyin-Backend (standardmäßig Wanxiang), Kandidaten im eigenen Fenster des jeweiligen Frameworks, kein UI-Hilfsprozess und noch eine Testversion. Das vollständige Pinshuo vereint Pinyin und Sprache in einer Sitzung, lässt beide mehrere Engines gleichzeitig nutzen und wählt das beste Ergebnis, und hat einen UI-Hilfsprozess für Kandidatenkarten und das Sprachpanel. Das Protokoll von mini ist eine Teilmenge des vollständigen; beide lassen sich nebeneinander installieren.

**Welches soll ich installieren?**

Spracheingabe oder mehrere Engines gleichzeitig: das vollständige Pinshuo (Sprache vorerst nur unter Linux). Nur Pinyin, oder um „Frontend und Engine getrennt“ kennenzulernen: Pinshuo mini. Nur ein gutes Wanxiang-Pinyin: Wanxiang direkt installieren, das ist einfacher und ausgereifter.

Weitere Antworten: [FAQ](https://pinshuo.hagicode.com/en-US/faq/) · [Pinshuo mini im Vergleich zur direkten Wanxiang-Installation](https://pinshuo.hagicode.com/en-US/compare/) (die Dokumentation gibt es derzeit nur auf Chinesisch (vereinfacht) und Englisch).

## Repositories

| Repository | Inhalt |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | Das Produkt: Protokollverträge, Gateway, Backends und Frontends. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | Die Dokumentationsseite, veröffentlicht unter [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Lizenz

Die Pinshuo-Repositories stehen unter Apache-2.0, siehe die `LICENSE` des jeweiligen Repositorys.
