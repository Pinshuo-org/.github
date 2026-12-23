# .github

Pinshuo(拼说)的 GitHub 组织主页和社区公共文件。组织页面上访客看到的介绍在 [`profile/`](profile/README.md)。

## 目录约定

- `profile/`:组织主页。`README.md` 是英文版,另有 9 个语言版本 `README.<locale>.md`:zh-CN、zh-Hant、ja-JP、ko-KR、de-DE、fr-FR、es-ES、pt-BR、ru-RU。
- `profile/assets/`:`logo.svg` 是主页顶部的标志,`avatar.png`(500×500)是组织头像的上传用图。两者都来自 `Pinshuo.Docs` 的标志(`public/logo.svg`),换标志时一起更新。
- `profile/assets/org-*.avif`:主页的三张配图,每张中英文各一份,由 `assets-src/` 里的脚本生成。
- `PRODUCT.md`:主页的产品简报,改文案前先读。

## 维护

本仓库没有应用的构建、测试和 CI 脚本,主页内容手工维护;配图的生成脚本在 `assets-src/`。10 个语言版本的结构和内容保持一致:改一个就同步改全部。非简体中文版本的文档链接指向英文文档站(`/en-US/`),因为文档站目前只有简体中文和英文。

组织头像、简介和链接在 GitHub 的组织设置里,不在本仓库中。头像没有 API,需要在网页上传 `profile/assets/avatar.png`。

## 许可证

Apache-2.0,见 [LICENSE](LICENSE) 和 [NOTICE](NOTICE)。
