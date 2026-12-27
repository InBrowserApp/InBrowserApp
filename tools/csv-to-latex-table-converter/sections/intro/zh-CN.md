## 如何把 CSV 或 Excel 数据转成 LaTeX 表格？

粘贴 CSV、从 Excel 或 Google 表格复制的单元格，或打开 UTF-8 编码的 CSV 或 TSV 文件。工具会识别逗号、制表符、分号和竖线。如果列数不对，请手动选择分隔符。若手头是整个工作簿，先[将工作表导出为 CSV](../spreadsheet-data-export/)。

统一设置各列的对齐方式。启用列标题后，首行会加粗，下方会多一条横线。把结果复制到文档正文，或另存为 `table.tex`，再用 `\input{table.tex}` 引入。文件只包含 `tabular` 片段。需要表题或编号时，把片段放到 `table` 环境中。

## 特殊字符如何处理？

例如，CSV 数据行 `"Research & development",25%` 会变成 `Research \& development & 25\% \\`。第一个 & 照原样显示，第二个用于分隔列。解析时会去掉包裹字段的引号，`0012` 这样的值会保留前导零。

单元格按文本处理，包括美元符号、下划线和反斜杠。引号内的换行会变成空格。请在转换后添加数学公式。排版中文或多语言内容时，可选用 XeLaTeX，并搭配支持相应字符的字体。

## 普通横线还是 booktabs 三线表？

默认使用 `\hline`，无需额外宏包。论文中常用粗细有别、间距更宽的横线。启用 **booktabs** 后，请将 `\usepackage{booktabs}` 添加到 `\begin{document}` 之前。生成的代码使用 `\toprule`、表头下方的 `\midrule` 和 `\bottomrule`。

表格不会自动折行或跨页。可先用 [CSV 编辑器](../csv-editor/)删除多余的列，再到文档或 [LaTeX 预览器](../latex-previewer/)中检查效果。
