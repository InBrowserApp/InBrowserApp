## How to compare two Excel or CSV files by key

Open the older version as the original file and the newer version as the updated file. You can compare two Excel workbooks, two CSV files, or one of each. If a workbook has several worksheets, choose the one you want to compare. Put the column names in the first populated row of each sheet or CSV.

Choose a key column in each file, such as SKU, order number, or customer ID. The two key columns can have different names. Every record needs a unique, non-empty key within its file. The tool matches the keys as written, so `0012` and `12` are different and sorting either file has no effect.

## Read and export the differences

An added record appears only in the updated file. A removed record appears only in the original file. For matched records, the report shows the original and updated value for each field that changed. The summary counts records, so three changed fields in one record still count as one change.

Try the price list example to see a price update, a discontinued SKU, and a new product. Filter the preview by change type, or download the full CSV report. Open the report in Excel, Google Sheets, or LibreOffice and filter by change, key, or column.

## What is compared

Fields are matched by their column headers. A non-empty value in a column present in only one version also appears in the report. Excel cells are compared using their displayed values, including stored formula results. To compare files consistently, use the same units and number formats in both versions. Files are read locally in your browser.
