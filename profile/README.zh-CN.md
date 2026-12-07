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

<p><strong>拼音和语音共用一个会话,后端可替换。</strong></p>

<p>拼音和语音在同一个输入会话里完成,背后的引擎可以替换的输入法。</p>

<p>
  <a href="https://pinshuo.hagicode.com/product-overview/"><strong>产品概览</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/">文档</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">源码</a>
</p>

</div>

---

## 一览

- **一个会话。** 拼音和语音在同一个输入会话里完成,不用在两种输入方式之间来回切换。
- **后端可替换。** 前端只连 Gateway。新增后端等于一个新容器,再在 Gateway 配置里登记。
- **原生前端。** 前端在用户机器上运行,能用原生方式实现的就用原生方式实现。
- **契约先于实现。** 前端、后端和外发数据各有一份独立于语言的契约。

## 整体结构

原生前端 → Gateway 容器 → 多个后端容器(拼音、语音)。Gateway 负责聚合、优选、排序,把结果交回前端。除前端外,全部以容器部署。

## 仓库

| 仓库 | 内容 |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | 产品本身:协议契约、Gateway、后端和前端。 |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | 文档站,发布在 [pinshuo.hagicode.com](https://pinshuo.hagicode.com)。 |

## 许可证

Pinshuo 的仓库使用 Apache-2.0,见各仓库的 `LICENSE`。
