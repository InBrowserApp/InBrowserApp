## How to compare two Excel workbooks

Choose the older file under **Original workbook** and the newer version under **Updated workbook**. The comparison starts automatically. It checks worksheets with the same name, including hidden sheets, and compares cells at the same address. You can use XLSX and XLSM files without uploading them.

Filter the report by worksheet or type of change. Select **Download full CSV report** to export all differences, including those outside the current filters. The CSV separates formulas from saved values and prefixes formula text with an apostrophe so spreadsheets can read it as text.

## Find a formula change even when the total is the same

Try the budget example. In `Budget!B4`, the original formula is `=SUM(B2:B3)` and the updated formula is `=B2+B3`. Both return `1500`, yet the formula changed. If a formula stays the same but its saved result changes, the report lists a value change. A cell with both changes counts once, as a formula change.

Excel files can contain a saved result from the last calculation. This tool reads that result without recalculating formulas. If a result is missing or out of date, recalculate and save the workbooks in Excel before comparing again. When Excel stores a formula once for a range of cells, text like `"Q1"` inside the formula can be mistaken for a cell reference. Check unexpected changes in these shared formulas in Excel.

## What happens when rows or worksheets move?

Worksheet order does not matter. A renamed worksheet appears as a removed sheet and an added sheet. Each is listed once. The tool compares cells only on sheets present in both files. Inserting a row can change many addresses. For a table sorted differently in each file, use [Compare Excel & CSV Files](../compare-excel-csv/) to match records by ID instead.

## What does the comparison cover?

The report compares stored values and their types, including numbers and text, plus formula expressions. Quotation marks distinguish text from numbers in the preview. Dates appear as their underlying Excel serial numbers. Formatting, charts, comments, macros, sheet visibility and layout changes are outside the comparison. Password-protected files must be unlocked first. Open either version in the [XLSX Viewer](../xlsx-viewer/) to inspect its layout.
