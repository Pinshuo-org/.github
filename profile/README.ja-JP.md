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

<p>ピンインと音声が 1 つの入力セッションを共有します。Pinshuo は選んだ複数のエンジンに同時に問い合わせ、もっとも可能性の高い結果を先頭に置きます。エンジンは差し替えも追加もできます。</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/download/"><strong>ダウンロードとインストール</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/">製品概要</a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">ドキュメント</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">ソースコード</a>
</p>

<p>音声入力は現在 Linux のみ。Windows はピンインのみで、macOS は予定段階です。</p>

</div>

---

![Pinshuo の断面図:キー入力と音声が同じセッションに入り、使っているアプリに確定される。](./assets/org-session.en.avif)

## 概要

- **一つのセッション。** ピンインと音声を同じ入力セッションの中で完結でき、二つの入力方式を行き来する必要がありません。
- **差し替え可能なバックエンド。** フロントエンドが接続するのは Gateway だけです。バックエンドの追加は、コンテナを一つ追加して Gateway の設定に登録するだけです。
- **ネイティブなフロントエンド。** フロントエンドはユーザーのマシン上で動作し、可能な限りネイティブな方法で実装します。
- **実装より先に契約。** フロントエンド、バックエンド、外部へ送るデータには、それぞれ言語に依存しない契約があります。

## 全体の構成

ネイティブなフロントエンド → Gateway コンテナ → 複数のバックエンドコンテナ(ピンイン、音声)。Gateway が結果を集約・選別・並べ替えてフロントエンドに返します。フロントエンド以外はすべてコンテナとしてデプロイします。

![Pinshuo の構成:ネイティブのフロントエンド、Gateway、入れ替え可能なピンインと音声のバックエンドコンテナ。](./assets/org-architecture.en.avif)

![複数のエンジンを同時に使う:ピンインは 1 つの候補リストに統合され、音声は一致すれば統合、違えば選択カードを表示する。](./assets/org-multi.en.avif)

## よくある質問

**なぜ入力メソッドをコンテナ化するのですか?**

Gateway と各バックエンドエンジンはコンテナで動き、フロントエンドはシステムの入力メソッドフレームワークに組み込むためネイティブのままです。これにより、フロントエンドに手を入れずにエンジンを入れ替えられ、1 つのエンジンの不調が入力を止めず(ヘルスチェック、タイムアウト時のフォールバック、再接続)、バックエンドをこのマシン・LAN・リモートのどこにでも置けます。代償は、rootless podman が必要なこと、メモリの追加消費、キーごとに数ミリ秒の増加です([1 台のマシンで 1 回だけ測定](https://pinshuo.hagicode.com/en-US/compare/measurements/):エンジン部分で約 3.4〜4.5 ms)。

**Pinshuo mini とフル版の Pinshuo はどう違いますか?**

[Pinshuo mini](https://github.com/Pinshuo-org/pinshuo-mini) は簡易版です。ピンインのみ、ピンインのバックエンドは一度に 1 つ(既定は Wanxiang)、候補は各フレームワーク標準の候補ウィンドウに表示、UI ヘルパープロセスはなく、現時点では試用版です。フル版の Pinshuo は、ピンインと音声を 1 つのセッションにまとめ、それぞれ複数のエンジンを同時に使って最良の結果を選び、候補カードや音声パネルを描く UI ヘルパーを備えます。mini のプロトコルはフル版のサブセットで、両者は共存できます。

**どちらを入れればよいですか?**

音声入力や複数エンジンの同時利用が必要ならフル版(音声は今のところ Linux のみ)。ピンインだけでよい、または「フロントエンドとエンジンの分離」を試したいなら Pinshuo mini。使いやすい Wanxiang ピンインだけが欲しいなら、Wanxiang を直接導入するほうが簡単で成熟しています。

その他の回答:[FAQ](https://pinshuo.hagicode.com/en-US/faq/) · [Pinshuo mini と Wanxiang 直接導入の比較](https://pinshuo.hagicode.com/en-US/compare/)(ドキュメントサイトは現在、簡体字中国語と英語のみ)。

## リポジトリ

| リポジトリ | 内容 |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | 製品本体:プロトコル契約、Gateway、バックエンド、フロントエンド。 |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | 軽量版:ピンインのみ、Wanxiang バックエンド 1 つ、音声と UI ヘルパーなし。 |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Rime の候補ウィンドウ用テーマ。小狼毫(Windows)、鼠鬚管(macOS)、fcitx5-rime(Linux)向けで、配色は Pinshuo と同じです。 |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | CI プラットフォームに依存しない、チャネルごとのパッケージングとリリースのスクリプト。 |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | ドキュメントサイト。公開先: [pinshuo.hagicode.com](https://pinshuo.hagicode.com)。 |

## サポートとライセンス

質問と不具合:[Issues](https://github.com/Pinshuo-org/pinshuo/issues)。各リリースとチェックサム:[Releases](https://github.com/Pinshuo-org/pinshuo/releases)。

Pinshuo のリポジトリは Apache-2.0 で公開しています。各リポジトリの `LICENSE` を参照してください。
