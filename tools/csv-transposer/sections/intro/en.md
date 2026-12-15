## How to transpose a CSV file or spreadsheet

Open a CSV or TSV file to transpose it immediately. For cells copied from Excel or Google Sheets, paste them and choose **Transpose table**. The first row becomes the first column. A list in a single column becomes one row. The order of the values stays the same, and your original file stays on your device.

For example, this sales report has three rows and four columns.

```csv
Product,Jan,Feb,Mar
Tea,18,21,16
Coffee,24,19,25
```

After transposing, each month has its own row. The result has four rows and three columns.

```csv
Product,Tea,Coffee
Jan,18,24
Feb,21,19
Mar,16,25
```

## What happens to headings, quotes and missing cells?

Every cell moves with its row, including headings and repeated values. The tool keeps quoted separators, escaped double quotes and line breaks inside a cell. A short row gets empty cells on the right up to the width of the longest row. The transposed table can contain up to one million cells after padding.

If the preview has the wrong number of columns, choose the separator yourself. The choices are comma, tab, semicolon and vertical bar. Use **Tab** for a range copied from a spreadsheet. Files can be UTF-8 or UTF-16 with a byte order mark. To filter rows or rearrange individual columns first, open the [CSV Editor](/tools/csv-editor/).

## Copy the table or download a file

**Copy table** puts tabs between cells for pasting into a spreadsheet. It adds an apostrophe to identifiers such as `00123` and values starting with `=`, `+`, `-` or `@` so spreadsheet apps treat them as text.

Download the delimited file to keep the original field values, including leading zeros. A spreadsheet may interpret some values as dates, numbers or formulas when opening a file. Import untrusted data as text. For an Excel workbook, open the downloaded file in the [CSV / TSV to XLSX Converter](/tools/csv-to-xlsx-converter/).
