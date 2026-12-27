## 在 Excel 或 Google Sheets 中打开 BibTeX 文件

从 Zotero 或 JabRef 将文献库导出为 UTF-8 编码的 `.bib` 文件，或使用 LaTeX 项目的文献库。将文件拖放到此处，检查预览并下载 CSV。导入时使用逗号作为分隔符。将标识符列设为文本以保留前导零。

每条记录按原顺序生成一行。重复的引用键保留在不同行中。转换器在浏览器中运行，支持最大 10 MiB 的文件和最多一百万个单元格的表格。

## BibTeX 字段如何处理？

对于以 `@article{parks2024,` 开头的记录，前两列分别是值为 `parks2024` 的 `citation_key` 和值为 `article` 的 `entry_type`。字段名转换为小写列标题。`author = {Lee, Kim and Costa, Ana}` 这样的字段会成为包含 **Lee, Kim and Costa, Ana** 的单个单元格。缺失的字段留空。

简单值的外层大括号或引号会被移除。内部大括号、LaTeX 命令、宏名称以及用 `#` 连接的表达式保留为文本。转换器跳过注释、`@string` 定义和 `@preamble` 块。它不会展开宏或继承其他记录的字段。前置单引号可保护可能被电子表格视为公式的文本。

## 筛选文献综述的参考文献

按年份或关键词筛选，添加筛选决定列，并使用 [CSV 重复项删除器](../csv-duplicate-remover/) 检查重复的 DOI。分享前检查备注和附件路径。保留原始文献库以供引用。

对于 RIS 导出文件，请使用 [RIS 转 CSV 转换器](../ris-to-csv-converter/)。如需创建格式化参考文献列表，请使用 [参考文献转换器](../bibliography-converter/)。
