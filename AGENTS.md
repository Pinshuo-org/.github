# AGENTS.md

给 agent 看的指南。面向人的概述见 [README.md](README.md)。

## 仓库是什么

Pinshuo-org 的 `.github` 仓库:组织主页(`profile/README*.md`,10 个语言版本)和组织级的 `LICENSE`、`NOTICE`。没有应用代码。

## 目录

- `profile/README.md`:英文版组织主页,GitHub 组织页面读取的就是这个文件。
- `profile/README.<locale>.md`:其余 9 个语言版本(zh-CN、zh-Hant、ja-JP、ko-KR、de-DE、fr-FR、es-ES、pt-BR、ru-RU)。
- `profile/assets/`:`logo.svg` 和 `avatar.png`(500×500 PNG),以及三张主页配图 `org-session`、`org-architecture`、`org-multi`(AVIF,每张有 `.zh` 和 `.en` 两个版本)。
- `assets-src/`:三张配图的生成脚本(见下面「配图」)。
- `PRODUCT.md`:主页的产品简报(受众、目的、定位、运行环境、手头证据)。改主页文案前先读它,产品定位变了先改它。
- `LICENSE`(Apache-2.0)、`NOTICE`:许可证与版权声明。
- `README.md`:本仓库自身的说明,不显示在组织主页上。

## 构建、测试、检查

本仓库没有应用的构建脚本、测试脚本、检查脚本,也没有 CI 检查(无 `.github/workflows`;`.gitea/workflows/sync-main.yml` 只把 `main` 同步到 GitHub)。配图的生成脚本在 `assets-src/`(见下面「配图」)。验证靠读文件。以下是可以手动运行的只读结构检查,不是仓库内的脚本:

- `grep -c '^## ' profile/README*.md`:每个文件应为 5 个二级标题(一览、整体结构、常见问题、仓库、支持与许可证)。
- `grep -c 'href=' profile/README*.md`:每个文件应为 14 行(首屏第一个链接是「下载与安装」)。
- `file profile/assets/avatar.png`:应为 `500 x 500`。
- `grep -c 'assets/org-' profile/README*.md`:每个文件应为 3(三张配图)。

## 配图

三张图用 `epic-infographics` 技能的「剖面图」(cutaway)风格画,和 `pinshuo-mini` 的 `docs/images/` 同一套画法。`assets-src/` 下每个 `org-*.mjs` 同时生成中英文两份 HTML,技能的检查脚本预检,渲染成 PNG,再转成 AVIF 写进 `profile/assets/`。PNG 只是中间产物(`assets-src/out/`,已忽略)。

```bash
cd assets-src
npm install                                  # 只需要 sharp
export EPIC_SKILL=<epic-infographics 技能目录>   # 要装过 playwright 和 chromium
./make.sh org-session 1200 630
./make.sh org-architecture 1200 780
./make.sh org-multi 1200 760
```

- zh-CN 版 README 引用 `.zh.avif`,其余 9 个版本引用 `.en.avif`(图里的文字只有中英文两种)。图下的 alt 文字各用各的语言。
- 图上的事实来自文档站「产品概览」「架构总览」「多引擎拼音」「多引擎语音」。产品或文档变了,先改脚本里的文字再重画;例句和候选词是演示,图上已标明。图上不画「是否在真桌面验证过」。

## 约定

- 10 个语言版本的结构保持一致:相同的二级标题数量、相同的语言切换链接行、相同位置的三张配图。改一个版本,同步改全部 10 个。
- 「常见问题」一节是 3 问 3 答,事实来自文档站 FAQ(`Pinshuo.Docs` 的 `faq/`),改其中一边要同步另一边和全部 10 个语言版本。数字(如每个键多约 3.4 到 4.5 毫秒)只引用文档站「实测数据」里已有的单机实测,不要写成「感觉不到差别」。
- 首屏顺序:加粗的一句话、介绍、「下载与安装 · 产品概览 · 文档 · 源码」、平台说明(语音目前只在 Linux,Windows 只有拼音,macOS 计划中)。平台情况变了,以文档站首页 `Pinshuo.Docs` 的 `src/data/home.ts` 为准,同步改全部 10 个版本。
- 「仓库」表列出组织里所有公开仓库(`.github` 除外),新增或归档公开仓库时同步改。
- 版本号变得很快,主页不写版本号,只链到 Releases。实测数字必须带条件并链到文档站「实测数据」(`compare/measurements/`)。
- 文档链接:zh-CN 版指向中文路径(`https://pinshuo.hagicode.com/`、`/product-overview/`),其余版本指向 `/en-US/`,因为文档站目前只有简体中文和英文。
- 各语言版本用各自的语言写;本文件与根目录 `README.md` 用中文。

## 陷阱

- 组织头像、简介、链接在 GitHub 的组织设置里,不在本仓库中。头像没有 API,需要在网页上传 `profile/assets/avatar.png`。仓库里改了头像文件,并不会改变组织页面。
- 根目录 `README.md` 不是组织主页。改组织主页要改 `profile/` 下的文件。
- `profile/assets/logo.svg` 和 `avatar.png` 与 Pinshuo.Docs 的 `public/logo.svg` 是同一个标志(拼图式对话气泡)。换标志时两个文件一起更新。
- Git 远端:本仓库的工作流形态是 `local-hub-source`(见 mono 根目录 `.hagicode/monospecs.yaml` 的 `metadata.workflow`)。`origin` 是本地 hub(`http://192.168.50.148:30500/Pinshuo-org/.github.git`),`github` 是 GitHub 公开主机。提交在 `main` 上,推送到 `origin`。不要直接推送到 `github`,不要强制推送。

## 不要碰

- `LICENSE`、`NOTICE`:组织的许可证和版权声明,未经用户明确要求不修改。
- 不要只改 `profile/` 中的一个语言版本而不改其余版本。
- 不要把 GitHub 组织设置里的内容(头像、简介、链接)写进仓库当作已生效的配置。
