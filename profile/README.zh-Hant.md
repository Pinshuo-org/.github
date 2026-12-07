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

<p>拼音和語音在同一個輸入會話裡完成,背後的引擎可以替換的輸入法。</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>產品概覽</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">文件</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">原始碼</a>
</p>

</div>

---

## 一覽

- **一個會話。** 拼音和語音在同一個輸入會話裡完成,不用在兩種輸入方式之間來回切換。
- **後端可替換。** 前端只連接 Gateway。新增後端等於新增一個容器,再在 Gateway 設定裡登記。
- **原生前端。** 前端在使用者的機器上執行,能用原生方式實作的就用原生方式實作。
- **契約先於實作。** 前端、後端和外送資料各有一份獨立於語言的契約。

## 整體結構

原生前端 → Gateway 容器 → 多個後端容器(拼音、語音)。Gateway 負責彙整、擇優、排序,把結果交回前端。除前端外,全部以容器部署。

## 儲存庫

| 儲存庫 | 內容 |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | 產品本身:協定契約、Gateway、後端和前端。 |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | 文件站,發布在 [pinshuo.hagicode.com](https://pinshuo.hagicode.com)。 |

## 授權條款

Pinshuo 的儲存庫使用 Apache-2.0,見各儲存庫的 `LICENSE`。
