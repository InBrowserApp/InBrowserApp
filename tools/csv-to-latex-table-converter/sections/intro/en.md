## How to turn CSV or Excel cells into a LaTeX table

Paste CSV, copy a range from Excel or Google Sheets, or open a UTF-8 CSV or TSV file. The converter detects commas, tabs, semicolons and vertical bars. If the column count looks wrong, choose the delimiter yourself. For an entire workbook, [export a sheet to CSV](../spreadsheet-data-export/) first.

Choose the alignment for all columns. Keep the header option on to make the first row bold and add a line below it. Copy the result into the body of your document, or save it as `table.tex` and include it with `\input{table.tex}`. The file contains a `tabular` fragment. To add a caption or number, put it inside a `table` environment.

## What happens to special characters?

For example, the CSV row `"Research & development",25%` becomes `Research \& development & 25\% \\` in a data row. The first ampersand prints as text and the second separates the columns. Quotes around CSV fields are removed during parsing. A value such as `0012` keeps its leading zeros.

Cells are treated as text, including dollar signs, underscores and backslashes. Line breaks inside quoted cells become spaces. Add any math expressions after conversion. For multilingual text, choose a compiler and fonts that support your characters, such as XeLaTeX with an appropriate font.

## Standard rules or booktabs?

The default uses `\hline` and needs no extra package. For the wider spacing and different line weights common in research papers, enable **booktabs** and add `\usepackage{booktabs}` before `\begin{document}`. The generated fragment then uses `\toprule`, `\midrule` for a header, and `\bottomrule`.

A tabular table does not wrap long columns or split across pages automatically. Trim unnecessary columns in the [CSV Editor](../csv-editor/) and check the result in your document or the [LaTeX Previewer](../latex-previewer/).
