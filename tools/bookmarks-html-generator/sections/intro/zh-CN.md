## 将网址列表转换为浏览器书签

每行粘贴一个完整网址，或打开 UTF-8 编码的 TXT、CSV 或 TSV 文件。纯网址列表会使用各网址作为书签标题。如需为链接命名并整理到文件夹，请从 Excel 或 Google Sheets 复制包含表头的表格。

### 将 CSV 转换为带文件夹的书签

列名使用 `URL`、`Title` 和 `Folder`，顺序不限。只有 `URL` 必填。列之间可用逗号、分号或制表符分隔。在逗号分隔的文件中，包含逗号的标题须用双引号括起来。

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

这会创建 Work 文件夹，其中包含 News 和一个存放指南的 Reading 子文件夹。文件夹名之间使用 `/`，最多 20 层。文件夹留空时，书签位于顶层。相同路径共用文件夹。重复网址会保留，以便同一资源出现在不同文件夹中。

### 导入下载的 HTML 文件

下载 `bookmarks.html` 前，请检查被跳过的记录。仅接受不含内嵌登录信息的完整 HTTP 和 HTTPS 网址。预览最多显示 50 个书签，下载文件包含所有接受的书签，采用 Netscape Bookmarks HTML 格式。

在桌面版 Chrome 或 Edge 中，打开书签或收藏夹管理器，选择从 HTML 文件导入。在 Firefox 中，打开“管理书签”，选择“导入和备份”，然后选择从 HTML 导入书签。重复导入可能产生重复项。

要从笔记中收集网址，可以[从文本中提取网址](/zh-CN/tools/url-extractor/)。导入前如需检查表格，可打开 [CSV 编辑器](/zh-CN/tools/csv-editor/)。
