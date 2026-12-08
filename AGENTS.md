# AGENTS.md

给 agent 看的指南。面向人的概述见 [README.md](README.md)。

## 仓库是什么

Pinshuo-org 的 `.github` 仓库:组织主页(`profile/README*.md`,10 个语言版本)和组织级的 `LICENSE`、`NOTICE`。没有应用代码。

## 目录

- `profile/README.md`:英文版组织主页,GitHub 组织页面读取的就是这个文件。
- `profile/README.<locale>.md`:其余 9 个语言版本(zh-CN、zh-Hant、ja-JP、ko-KR、de-DE、fr-FR、es-ES、pt-BR、ru-RU)。
- `profile/assets/`:`logo.svg` 和 `avatar.png`(500×500 PNG)。
- `LICENSE`(Apache-2.0)、`NOTICE`:许可证与版权声明。
- `README.md`:本仓库自身的说明,不显示在组织主页上。

## 构建、测试、检查

本仓库没有构建脚本、测试脚本、检查脚本,也没有 CI 配置(无 `.github/workflows`)。验证靠读文件。以下是可以手动运行的只读结构检查,不是仓库内的脚本:

- `grep -c '^## ' profile/README*.md`:每个文件应为 4 个二级标题。
- `grep -c 'href=' profile/README*.md`:每个文件应为 13 个链接。
- `file profile/assets/avatar.png`:应为 `500 x 500`。

## 约定

- 10 个语言版本的结构保持一致:相同的二级标题数量、相同的语言切换链接行。改一个版本,同步改全部 10 个。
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
