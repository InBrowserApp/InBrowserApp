## Change a CSV delimiter without splitting cells

Paste a table or open a CSV, TSV or text file. Check the input delimiter and the column count. If a file uses decimal commas or several punctuation marks, choose the input delimiter yourself. Automatic detection is a guess, especially for one row or one column. The converter treats a TSV file as tab-separated unless a separator hint or your selection overrides it.

Choose the output delimiter your destination expects. Automatic output converts comma-separated CSV to TSV and uses commas for tab, semicolon or pipe input. Copy the converted text or download the file. Your data is processed locally in your browser.

## Convert semicolons to commas for an Excel export

Some regional settings use a comma as the decimal mark and a semicolon between columns. For example, the row `001;"Lee, Sam";12,50` becomes `001,"Lee, Sam","12,50"` in comma-separated CSV. The name and price each stay in one cell. Replacing every comma or semicolon by hand can change the values.

The converter keeps the first row, empty fields, blank lines and line breaks within quoted cells. It doubles a literal double quote inside a quoted field. It may also quote cells containing other common separators or surrounding spaces. Numbers, dates and formulas stay as text during conversion.

## What to check before importing

Downloads use UTF-8. A leading Excel hint such as `sep=;` sets the input delimiter and is omitted from the result. For files, use UTF-8 or UTF-16 with a byte order mark. Tab-separated output uses CSV-style quoting, so check that your importer supports quoted fields.

Spreadsheet apps may remove leading zeros or evaluate formulas when opening text files. Import identifiers as text and review untrusted values before opening them in a spreadsheet. Use the [CSV Editor](/tools/csv-editor/) to change individual cells, the [CSV / TSV to XLSX Converter](/tools/csv-to-xlsx-converter/) for an Excel workbook or the [Comma-Separated List Converter](/tools/comma-separated-list-converter/) for a single list.
