## How to split Excel sheets into separate files

Choose a local `.xlsx` workbook. Check the sheet names and used ranges, then select the tabs you need. One selected tab downloads as a single XLSX file. Multiple tabs download as one ZIP with a separate workbook for each sheet. For example, selecting January and February produces `January.xlsx` and `February.xlsx`.

Each file has one visible worksheet with its original tab name. The tool adjusts filenames that contain reserved characters or would otherwise collide. Your original workbook stays on your device and is unchanged.

## What happens to formulas?

Each new workbook contains the saved cell values. A formula that refers to another tab keeps its last saved result, so you can share a summary without including the source sheet. The formula itself is removed. The browser does not recalculate the workbook. If results are missing, those cells are blank. Recalculate and save in Excel before splitting if the values need updating.

## What to check before sharing

Only visible worksheets are selected initially. A hidden or very hidden sheet becomes visible if you choose to export it. **Hidden rows and columns are included.** Check the exported data, including saved results from other sheets, before sending it to anyone.

Text, numbers, dates, common number formats and merged cells are kept. Colors, fonts, charts, images, comments, links and workbook settings are omitted. This tool accepts unencrypted XLSX workbooks. For an older file, use [XLS to XLSX](../xls-to-xlsx-converter/) first.

To export one CSV per sheet, use the [spreadsheet data exporter](../spreadsheet-data-export/). To divide one table by row count or size, use the [CSV splitter](../csv-splitter/).
