## 如何生成 Markdown 目录

粘贴 README 内容或打开本地 Markdown 文件。编辑文档时，带链接的目录会实时更新。复制目录，并将它粘贴到 Markdown 文档开头附近。默认排除 H1 标题，避免将文档主标题列入目录。长文档可将目录收录至 H3，让目录更简洁。Markdown 内容仅在浏览器中处理。

```markdown
- [Getting started](#getting-started)
  - [Install](#install)
  - [Configure](#configure)
- [FAQ](#faq)
```

## GitHub 标题链接的生成规则

目录会收录以井号开头的标题，以及在下一行用等号或连字符标记的标题。围栏代码块内的标题会被略过。生成的链接遵循 GitHub 规则，保留非拉丁文字，并为重复的锚点添加数字后缀。调整目录收录的标题层级，链接仍会指向原来的章节。修改或重新排列标题后，请重新生成目录。
