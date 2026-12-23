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

<p>拼音和语音共用一个输入会话。拼说同时询问你选的多个引擎,把最可能对的结果排在前面。引擎可以换,也可以自己加。</p>

<p>
  <a href="https://pinshuo.hagicode.com/download/"><strong>下载与安装</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/product-overview/">产品概览</a>
  ·
  <a href="https://pinshuo.hagicode.com/">文档</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">源码</a>
</p>

<p>语音目前只在 Linux 上可用。Windows 只有拼音,macOS 在计划中。</p>

</div>

---

![拼说剖面图:按键和语音进入同一个会话,结果落进你正在用的应用。](./assets/org-session.zh.avif)

## 一览

- **一个会话。** 拼音和语音在同一个输入会话里完成,不用在两种输入方式之间来回切换。
- **后端可替换。** 前端只连 Gateway。新增后端等于一个新容器,再在 Gateway 配置里登记。
- **原生前端。** 前端在用户机器上运行,能用原生方式实现的就用原生方式实现。
- **契约先于实现。** 前端、后端和外发数据各有一份独立于语言的契约。

## 整体结构

原生前端 → Gateway 容器 → 多个后端容器(拼音、语音)。Gateway 负责聚合、优选、排序,把结果交回前端。除前端外,全部以容器部署。

![拼说整体结构:原生前端、Gateway,以及可替换的拼音和语音后端容器。](./assets/org-architecture.zh.avif)

![多个引擎同时工作:拼音融合成一份候选,语音一致就合并、不一致就出选择卡。](./assets/org-multi.zh.avif)

## 常见问题

**为什么要把输入法容器化?**

Gateway 和各个后端引擎以容器运行;前端要接系统的输入法框架,所以保持原生。这样换引擎不用动前端,一个引擎出问题不会拖住打字(健康检查、超时降级、断线重连),后端也可以在本机、局域网或远端。代价是要装 rootless podman、多占一些内存,每个键多几毫秒([只在一台机器上测过一次](https://pinshuo.hagicode.com/compare/measurements/):引擎一段约多 3.4 到 4.5 毫秒)。

**拼说mini 和完整版拼说有什么区别?**

[拼说mini](https://github.com/Pinshuo-org/pinshuo-mini) 是精简版:只做拼音,一次只接一个拼音后端(默认万象),候选用各输入法框架自带的候选窗,没有界面辅助进程,目前是试用版。完整版拼说让拼音和语音共用一个会话,两者都可以同时接多个引擎并优选,还有界面辅助进程画候选卡片和语音面板。mini 的协议是完整版的子集,两者可以共存。

**我该装哪一个?**

要语音输入或多个引擎同时优选:完整版(目前语音只在 Linux 上)。只要拼音,或想看看"前端和引擎分开"是什么样:拼说mini。只想要一个好用的万象拼音:直接装万象,更简单也更成熟。

更多回答:[常见问题](https://pinshuo.hagicode.com/faq/) · [拼说mini 对比直接装万象](https://pinshuo.hagicode.com/compare/)。

## 仓库

| 仓库 | 内容 |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | 产品本身:协议契约、Gateway、后端和前端。 |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | 精简版:只有拼音,一个万象后端,没有语音和 UI 助手。 |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Rime 候选窗主题,适用于小狼毫(Windows)、鼠须管(macOS)和 fcitx5-rime(Linux),配色与拼说一致。 |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | 多渠道打包与发布脚本,不依赖特定的 CI 平台。 |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | 文档站,发布在 [pinshuo.hagicode.com](https://pinshuo.hagicode.com)。 |

## 支持与许可证

问题和缺陷:[Issues](https://github.com/Pinshuo-org/pinshuo/issues)。各版本的安装包和校验文件:[Releases](https://github.com/Pinshuo-org/pinshuo/releases)。

Pinshuo 的仓库使用 Apache-2.0,见各仓库的 `LICENSE`。
