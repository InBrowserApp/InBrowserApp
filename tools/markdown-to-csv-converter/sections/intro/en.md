## How to convert a Markdown table to CSV

Paste the original Markdown from a README, a note or a chat response. You can also open a UTF-8 `.md` file. If it contains multiple tables, choose one by its column headings. The preview shows up to 10 rows. Copy or download to export the whole selected table, including its header.

For example, this table has two columns. The colon aligns the quantity to the right in Markdown.

```markdown
| Item       | Quantity |
| ---------- | -------: |
| Tea, green |        2 |
| Coffee     |        3 |
```

The CSV skips the alignment row. The comma in the first item stays inside the quoted field.

```csv
"Item","Quantity"
"Tea, green","2"
"Coffee","3"
```

## Why is a table missing or split into extra columns?

Use GitHub-style pipe tables with a header and a matching separator row. Leave blank lines around the table to separate it from nearby text. Tables inside fenced code blocks are examples, so remove the surrounding backticks to convert them. For a table copied from a rendered web page, use the [HTML Table to CSV Converter](/tools/html-to-csv-converter/).

Write `A \| B` to keep a vertical bar inside a cell. Put a backslash before the pipe even inside inline code. The converter keeps link labels and inline code text, drops emphasis markers and doubles quotes inside CSV fields.

## Opening the file in a spreadsheet

The download includes a UTF-8 byte order mark to help spreadsheets recognize non-English text. Values that look like formulas get a leading apostrophe. Import identifiers as text to keep leading zeros. Use the [CSV Editor](/tools/csv-editor/) to change values, or the [Markdown Table Editor](/tools/markdown-table-editor/) for the reverse conversion.
