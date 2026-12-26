## How to extract hyperlinks from Excel

Choose an unencrypted `.xlsx` or `.xlsm` file up to 32 MiB. Select a worksheet or search by destination, cell address or link text. Copy one destination, copy all matches one per line or download a CSV with the worksheet, cell, destination and text. Repeated links keep their original locations.

For example, a product catalog may show **Manual** in cell B7 while the actual destination is `https://example.org/manual.pdf`. Exporting the visible text alone would lose that address. An internal link such as `#Prices!A1` points to a cell in the same workbook.

## Which links are included?

The tool reads inserted cell links and direct formulas such as `=HYPERLINK("https://example.org","Guide")` with a quoted destination. A linked range appears once with the first cell’s text. Stored values may differ from the formatting shown in Excel. Relative paths stay relative.

Formulas that build a destination from other cells are not evaluated. Inspect them in the [Excel formula extractor](../excel-formula-extractor/). Links on pictures and shapes are excluded. For plain text addresses, paste the cells into the [URL extractor](../url-extractor/).

Processing stays in this browser. Review destinations before using them. To prevent spreadsheets from treating text as a formula, CSV export may add an apostrophe at the start of a field or after a separator within an address. Copy the destination to keep the original address.
