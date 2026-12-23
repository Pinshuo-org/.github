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

<p>Pinyin und Sprache teilen sich eine Eingabesitzung. Pinshuo fragt die gewählten Engines gleichzeitig und stellt das wahrscheinlichste Ergebnis nach vorn. Engines lassen sich austauschen oder selbst ergänzen.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/download/"><strong>Herunterladen und installieren</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/">Produktübersicht</a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Dokumentation</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Quellcode</a>
</p>

<p>Spracheingabe gibt es derzeit nur unter Linux. Windows hat nur Pinyin, macOS ist geplant.</p>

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

Das Gateway und die Backend-Engines laufen als Container; das Frontend bleibt nativ, weil es sich in das Eingabemethoden-Framework Ihres Systems einklinkt. So lässt sich eine Engine austauschen, ohne das Frontend anzufassen, eine ausfallende Engine hält das Tippen nicht auf (Health-Checks, Timeout-Fallback, Wiederverbindung), und Backends können auf diesem Rechner, im LAN oder entfernt laufen. Der Preis: rootless podman, zusätzlicher Arbeitsspeicher und einige Millisekunden mehr pro Taste ([einmal auf einem Rechner gemessen](https://pinshuo.hagicode.com/en-US/compare/measurements/): etwa 3,4 bis 4,5 ms für den Engine-Teil).

**Wie unterscheidet sich Pinshuo mini vom vollständigen Pinshuo?**

[Pinshuo mini](https://github.com/Pinshuo-org/pinshuo-mini) ist die abgespeckte Version: nur Pinyin, jeweils ein Pinyin-Backend (standardmäßig Wanxiang), Kandidaten im eigenen Fenster des jeweiligen Frameworks, kein UI-Hilfsprozess und noch eine Testversion. Das vollständige Pinshuo vereint Pinyin und Sprache in einer Sitzung, lässt beide mehrere Engines gleichzeitig nutzen und wählt das beste Ergebnis, und hat einen UI-Hilfsprozess für Kandidatenkarten und das Sprachpanel. Das Protokoll von mini ist eine Teilmenge des vollständigen; beide lassen sich nebeneinander installieren.

**Welches soll ich installieren?**

Spracheingabe oder mehrere Engines gleichzeitig: das vollständige Pinshuo (Sprache vorerst nur unter Linux). Nur Pinyin, oder um „Frontend und Engine getrennt“ kennenzulernen: Pinshuo mini. Nur ein gutes Wanxiang-Pinyin: Wanxiang direkt installieren, das ist einfacher und ausgereifter.

Weitere Antworten: [FAQ](https://pinshuo.hagicode.com/en-US/faq/) · [Pinshuo mini im Vergleich zur direkten Wanxiang-Installation](https://pinshuo.hagicode.com/en-US/compare/) (die Dokumentation gibt es derzeit nur auf Chinesisch (vereinfacht) und Englisch).

## Repositories

| Repository | Inhalt |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | Das Produkt: Protokollverträge, Gateway, Backends und Frontends. |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | Die abgespeckte Version: nur Pinyin, ein Wanxiang-Backend, keine Sprache und kein UI-Helfer. |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Rime-Themes für das Kandidatenfenster von Weasel (Windows), Squirrel (macOS) und fcitx5-rime (Linux), in den Farben von Pinshuo. |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | Paketierungs- und Release-Skripte für alle Kanäle, unabhängig von der CI-Plattform. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | Die Dokumentationsseite, veröffentlicht unter [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Support und Lizenz

Fragen und Fehler: [Issues](https://github.com/Pinshuo-org/pinshuo/issues). Alle Releases mit Prüfsummen: [Releases](https://github.com/Pinshuo-org/pinshuo/releases).

Die Pinshuo-Repositories stehen unter Apache-2.0, siehe die `LICENSE` des jeweiligen Repositorys.
