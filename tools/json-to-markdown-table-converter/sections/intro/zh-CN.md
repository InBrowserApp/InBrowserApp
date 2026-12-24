## 将 JSON 数组转为 Markdown 表格

粘贴对象数组或打开 UTF-8 JSON 文件。每个对象成为一行，数组后面出现的字段也会生成列。检查预览后，可将 Markdown 复制到 GitHub README、议题或拉取请求，也可下载 `.md` 文件。

例如 `[{"name":"Maya","score":0},{"name":"Leo"}]` 会生成 `name` 和 `score` 两列、两行。Maya 的分数是 `0`，Leo 缺少该字段，因此单元格为空。显式 `null` 显示为文本 `null`，长数字 ID 也会完整保留。

## 嵌套字段与数组

开启展开时，`{"contact":{"city":"Oslo"}}` 会生成名为 `contact.city` 的列。键名本身的点用反斜杠标记，以区别于嵌套路径。关闭展开时，对象保留为紧凑 JSON。数组始终保留在一个单元格中。

如果响应将记录包在 `data` 等字段中，请只复制该数组。可先用 [JSON 格式化工具](/zh-CN/tools/json-formatter/)检查结构。

## Markdown 字符如何处理？

转换器会转义竖线和格式字符，使 `A|B` 等值保持在一个单元格中。字符串中的换行变成 `<br>`。预览显示数据，自动链接等渲染细节取决于目标平台。要调整对齐方式或编辑单元格，可使用 [Markdown 表格编辑器](/zh-CN/tools/markdown-table-editor/)。

处理在浏览器中进行。输入限制为 64 KiB、50 列及 2,000 个数据单元格，包括空单元格。
