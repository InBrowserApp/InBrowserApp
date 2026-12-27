## 将 JSON 数组转换为 HTML 表格

粘贴对象数组或打开 UTF-8 编码的 JSON 文件。每个对象对应一行，每个字段成为列标题。如果 API 响应将列表放在 `data` 等字段中，请使用 [JSON 格式化工具](../json-formatter/) 找到并复制数组。

例如，`[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` 会生成两行三列。Maya 的分数仍为 `0`，Leo 缺少分数，因此对应单元格为空。显式的 `null` 显示为文本。较长的数字 ID 会保留所有数字。

## 嵌套字段如何变成列

开启展开功能时，`{"contact":{"city":"Oslo"}}` 会生成名为 `contact.city` 的列。字段名称中原有的点号会加上反斜杠，以区分不同路径。关闭展开功能可将每个嵌套对象保留为紧凑的 JSON。数组始终保留在一个单元格中。

## 复制表格或下载页面

检查预览后，将 `<table>` 片段复制到报告或博客文章的 HTML 源码中。列标题使用 `<th scope="col">`，以便屏幕阅读器将标题与数据单元格关联。转换器将 `A&B` 写为 `A&amp;B`，将标签视为文本，并将换行转换为 `<br>`。表格外观由网站的 CSS 控制。

下载独立 HTML 文件后，可直接在浏览器中打开。如需用于 README，请使用 [JSON 转 Markdown 表格](../json-to-markdown-table-converter/)。如需处理电子表格单元格，请使用 [CSV 转 HTML 表格](../csv-to-html-table-converter/)。

转换在本地进行。限制为 64 KiB UTF-8 输入、50 列和 2,000 个数据单元格（包括空白单元格）。
