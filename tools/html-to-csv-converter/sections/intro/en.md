## Extract a table from a webpage

Copy the table in your browser and paste it into the source box. If your clipboard includes HTML, the converter uses that markup. If you only see plain text, copy the `<table>` element from the page source or open a saved UTF-8 HTML file. A web address alone will not load the page.

Choose a table when there is more than one. The preview shows up to 10 rows. Copy or download to get the entire selected table, including header rows. The download includes a UTF-8 byte order mark to help spreadsheets recognize non-English text.

## How table cells become CSV fields

Each `<tr>` becomes a row. A cell containing `Tea, green` followed by a quantity of `2` becomes `"Tea, green","2"`. Double quotes inside a value are doubled. Line breaks from `<br>` stay inside the quoted field. Use the [CSV editor](/tools/csv-editor/) to review or change individual values.

A merged cell keeps its text in the top left position. Other positions covered by `rowspan` or `colspan` are empty. Short rows are padded with empty fields. Nested tables are listed separately and their text is excluded from the parent table.

## What gets exported?

The converter reads HTML structure locally. It does not run scripts, fetch images or apply CSS. It skips elements with the `hidden` attribute. Links contribute their text. Colors, formulas and interactive controls are not reproduced.

Values that look like spreadsheet formulas get a leading apostrophe. Check untrusted data before opening it, and import identifiers as text to preserve leading zeros. For the reverse conversion, use [CSV to HTML table](/tools/csv-to-html-table-converter/).
