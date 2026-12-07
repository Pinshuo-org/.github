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

<p><strong>ピンインと音声を一つのセッションで。裏のエンジンは差し替え可能。</strong></p>

<p>ピンインと音声が同じセッションを共有し、その裏で動くエンジンを差し替えられる入力メソッドです。</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>製品概要</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">ドキュメント</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">ソースコード</a>
</p>

</div>

---

## 概要

- **一つのセッション。** ピンインと音声を同じ入力セッションの中で完結でき、二つの入力方式を行き来する必要がありません。
- **差し替え可能なバックエンド。** フロントエンドが接続するのは Gateway だけです。バックエンドの追加は、コンテナを一つ追加して Gateway の設定に登録するだけです。
- **ネイティブなフロントエンド。** フロントエンドはユーザーのマシン上で動作し、可能な限りネイティブな方法で実装します。
- **実装より先に契約。** フロントエンド、バックエンド、外部へ送るデータには、それぞれ言語に依存しない契約があります。

## 全体の構成

ネイティブなフロントエンド → Gateway コンテナ → 複数のバックエンドコンテナ(ピンイン、音声)。Gateway が結果を集約・選別・並べ替えてフロントエンドに返します。フロントエンド以外はすべてコンテナとしてデプロイします。

## リポジトリ

| リポジトリ | 内容 |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | 製品本体:プロトコル契約、Gateway、バックエンド、フロントエンド。 |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | ドキュメントサイト。公開先: [pinshuo.hagicode.com](https://pinshuo.hagicode.com)。 |

## ライセンス

Pinshuo のリポジトリは Apache-2.0 で公開しています。各リポジトリの `LICENSE` を参照してください。
