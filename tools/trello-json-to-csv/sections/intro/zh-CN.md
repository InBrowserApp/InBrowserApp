## 如何将 Trello 看板导出为 CSV

在 Trello 中打开看板菜单，选择**打印、导出和分享**，然后导出 JSON。保存文件并在此打开，检查预览后下载 CSV。如果您有工作区 ZIP，请先解压其中一个看板的 JSON 文件。

[Trello 导出指南](https://support.atlassian.com/trello/docs/exporting-data-from-trello/)说明看板成员可以导出 JSON。Trello 内置的 CSV 导出需要 Premium 工作区。本转换器在本地读取文件，不连接您的账户。

## 每一行包含什么

每行按文件顺序代表一张卡片。例如，Review 列表中分配给 Ana 和 Sam 的卡片仍占一行，成员姓名在同一单元格中以分号分隔。列表和成员按 ID 匹配，未匹配的 ID 仍会显示。没有名称的标签在有颜色时使用其颜色。

CSV 使用英文列标题，包含描述、卡片 ID、链接、开始和截止日期、截止日期完成状态及最近活动。日期保留原始时区。已归档卡片也会包含在内。分别筛选 `Card archived` 和 `List archived`，以排除已归档卡片以及位于已归档列表中的卡片。

## 分享电子表格之前

没有可用名称的卡片会被跳过。评论、附件、自定义字段和清单项目不包含在内。CSV 用于报告，不能恢复看板。可能被识别为电子表格公式的文本会加上前导单引号。

分享前可在 [CSV 编辑器](../csv-editor/)检查私人描述和成员姓名，或[移除敏感列](../csv-column-redactor/)。要制作 Excel 工作簿，请[将 CSV 转为 XLSX](../csv-to-xlsx-converter/)。
