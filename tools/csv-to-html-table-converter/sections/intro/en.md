## Turn spreadsheet cells into an HTML table

Copy a range from Excel or Google Sheets and paste it here. You can also open a UTF-8 CSV or TSV file. Spreadsheet cells usually use tabs. If the preview splits a value in the wrong place, choose a delimiter manually. Commas, tabs, semicolons and vertical bars are supported.

For example, the CSV record `001,"Tea, green",4` has three fields. The quotes keep the comma in the second field. The leading zeros in `001` stay intact. Use two double quotes for a literal quote inside a quoted field. Empty lines are skipped, but empty cells count. Every record needs the same number of fields. To fix a missing field, use the [CSV editor](/tools/csv-editor/).

## Make headers meaningful

Use the first row for column names and the first column for row labels when they identify the rest of each row. The converter adds `scope="col"` or `scope="row"` to the corresponding `<th>` cells. A short `<caption>` can identify the table for screen reader users, for example, “Café prices in euros”. See the [W3C guide to tables with two headers](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Copy the code or save a page

**Copy HTML** copies the table alone for a website or CMS. **Download HTML** saves a complete UTF-8 page. The preview uses the site’s styles. The generated table has no built-in styling, so it can inherit your page’s CSS. Quoted line breaks become `<br>`, and the converter escapes text such as `<b>` so it displays literally.

Conversion runs in your browser. The input limit is 64 KiB, 2,000 cells and 50 columns. For a GitHub README, try the [Markdown table editor](/tools/markdown-table-editor/).
