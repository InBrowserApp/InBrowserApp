## 如何將 CSV 或 Excel 資料轉成 LaTeX 表格？

貼上 CSV 或從 Excel、Google 試算表複製的儲存格，也可以開啟 UTF-8 編碼的 CSV 或 TSV 檔。工具會辨識逗號、定位字元、分號和直線。如果欄數不對，請手動選取分隔符號。若手上是整份活頁簿，請先[將工作表匯出為 CSV](../spreadsheet-data-export/)。

所有欄位共用同一種對齊方式。啟用欄標題後，第一列會以粗體顯示，下方會加上橫線。將結果複製到文件正文，或存成 `table.tex` 再用 `\input{table.tex}` 引入。檔案只包含 `tabular` 片段。如需表格標題或編號，請將片段放入 `table` 環境。

## 特殊字元會怎麼處理？

例如，CSV 資料列 `"Research & development",25%` 會轉成 `Research \& development & 25\% \\`。第一個 & 會照原樣顯示，第二個用來分隔欄位。解析時會移除包住欄位的引號，並保留 `0012` 開頭的零。

儲存格內容一律視為文字，包括錢字號、底線和反斜線。引號內的換行會轉成空格。數學公式請在轉換後加入。排版中文或多語內容時，可用 XeLaTeX 搭配支援所需字元的字型。

## 一般橫線或 booktabs？

預設使用 `\hline`，不需額外套件。若想套用論文常見的寬間距和不同粗細的橫線，請啟用 **booktabs**，並將 `\usepackage{booktabs}` 加在 `\begin{document}` 之前。產生的程式碼會使用 `\toprule`、欄標題下方的 `\midrule` 和 `\bottomrule`。

欄位內的長文字不會自動換行，表格也不會自動跨頁。可以先用 [CSV 編輯器](../csv-editor/)刪除不需要的欄位，再到文件或 [LaTeX 預覽工具](../latex-previewer/)確認結果。
