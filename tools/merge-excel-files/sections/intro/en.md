## How to combine Excel files into one workbook

Choose or drop at least two XLSX files. Use the arrows to put the workbooks in order, check the list of new tabs and download `merged.xlsx`. Each workbook contributes its visible worksheets in their original order. Your files stay in the browser.

For example, if January and February both have a sheet named `Sales`, the new workbook contains `Sales` and `Sales (2)`. Duplicate names are compared without regard to case. Long names are shortened as needed to fit Excel’s 31-character limit.

## What happens to formulas and hidden data?

The workbook keeps cell values and number formats. Formulas become their last saved results. A result may be out of date or blank if it was never saved. Recalculate and save each source in Excel before merging. Charts, comments, hyperlinks and visual styles are removed.

Hidden worksheets are skipped. **Hidden rows and columns in visible sheets are included.** Saved formula results can also reveal data from a hidden sheet. Check the download before sharing it.

## Which workbooks can I merge?

Use ordinary, unencrypted XLSX files. For older files, use the [XLS to XLSX converter](/tools/xls-to-xlsx-converter/). All workbooks must use the same date system. Mixing the 1900 and 1904 systems can shift dates by 1,462 days.

This tool keeps sheets separate. To stack rows under one header instead, export the sheets as CSV and use [Merge CSV Files](/tools/merge-csv-files/). To save tabs as separate workbooks, use the [Excel Workbook Splitter](/tools/excel-workbook-splitter/).
