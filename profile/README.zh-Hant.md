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

<p><strong>拼音和語音共用一個會話,後端可替換。</strong></p>

<p>拼音和語音共用一個輸入會話。拼說同時詢問你選的多個引擎,把最可能對的結果排在前面。引擎可以換,也可以自己加。</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/download/"><strong>下載與安裝</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/">產品概覽</a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">文件</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">原始碼</a>
</p>

<p>語音目前只在 Linux 上可用。Windows 只有拼音,macOS 在計畫中。</p>

</div>

---

![拼說剖面圖:按鍵和語音進入同一個會話,結果落進你正在用的應用程式。](./assets/org-session.en.avif)

## 一覽

- **一個會話。** 拼音和語音在同一個輸入會話裡完成,不用在兩種輸入方式之間來回切換。
- **後端可替換。** 前端只連接 Gateway。新增後端等於新增一個容器,再在 Gateway 設定裡登記。
- **原生前端。** 前端在使用者的機器上執行,能用原生方式實作的就用原生方式實作。
- **契約先於實作。** 前端、後端和外送資料各有一份獨立於語言的契約。

## 整體結構

原生前端 → Gateway 容器 → 多個後端容器(拼音、語音)。Gateway 負責彙整、擇優、排序,把結果交回前端。除前端外,全部以容器部署。

![拼說整體結構:原生前端、Gateway,以及可替換的拼音和語音後端容器。](./assets/org-architecture.en.avif)

![多個引擎同時工作:拼音融合成一份候選,語音一致就合併、不一致就出選擇卡。](./assets/org-multi.en.avif)

## 常見問題

**為什麼要把輸入法容器化?**

Gateway 和各個後端引擎以容器執行;前端要接系統的輸入法框架,所以保持原生。這樣換引擎不用動前端,一個引擎出問題不會拖住打字(健康檢查、逾時降級、斷線重連),後端也可以在本機、區域網路或遠端。代價是要安裝 rootless podman、多佔一些記憶體,每個按鍵多幾毫秒([只在一台機器上測過一次](https://pinshuo.hagicode.com/en-US/compare/measurements/):引擎一段約多 3.4 到 4.5 毫秒)。

**拼說mini 和完整版拼說有什麼差別?**

[拼說mini](https://github.com/Pinshuo-org/pinshuo-mini) 是精簡版:只做拼音,一次只接一個拼音後端(預設萬象),候選使用各輸入法框架自帶的候選窗,沒有介面輔助行程,目前是試用版。完整版拼說讓拼音和語音共用一個會話,兩者都可以同時接多個引擎並擇優,還有介面輔助行程繪製候選卡片和語音面板。mini 的協定是完整版的子集,兩者可以並存。

**我該安裝哪一個?**

要語音輸入或多個引擎同時擇優:完整版(目前語音只在 Linux 上)。只要拼音,或想看看「前端和引擎分開」是什麼樣子:拼說mini。只想要一個好用的萬象拼音:直接安裝萬象,更簡單也更成熟。

更多回答:[常見問題](https://pinshuo.hagicode.com/en-US/faq/) · [拼說mini 對比直接安裝萬象](https://pinshuo.hagicode.com/en-US/compare/)(文件站目前只有簡體中文和英文)。

## 儲存庫

| 儲存庫 | 內容 |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | 產品本身:協定契約、Gateway、後端和前端。 |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | 精簡版:只有拼音,一個萬象後端,沒有語音和 UI 助手。 |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Rime 候選窗主題,適用於小狼毫(Windows)、鼠鬚管(macOS)和 fcitx5-rime(Linux),配色與拼說一致。 |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | 多通路打包與發布腳本,不依賴特定的 CI 平台。 |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | 文件站,發布在 [pinshuo.hagicode.com](https://pinshuo.hagicode.com)。 |

## 支援與授權條款

問題和缺陷:[Issues](https://github.com/Pinshuo-org/pinshuo/issues)。各版本的安裝包和校驗檔:[Releases](https://github.com/Pinshuo-org/pinshuo/releases)。

Pinshuo 的儲存庫使用 Apache-2.0,見各儲存庫的 `LICENSE`。
