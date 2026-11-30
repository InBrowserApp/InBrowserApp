## How to make a Markdown table

Type your headings in the top row and add as many rows or columns as needed. Choose a column alignment and copy the generated Markdown into a GitHub README, documentation page, or note that supports GitHub Flavored Markdown.

```markdown
| Item     | Quantity |
| -------- | -------: |
| Notebook |        2 |
| Pen      |        5 |
```

## Convert spreadsheet cells or CSV to Markdown

Copy a range from Excel or Google Sheets, open Import table, and select Spreadsheet cells (TSV). For comma-separated data, choose CSV. The first row becomes the header. You can also load the first top-level table from an existing Markdown document. Imports and edits stay in your browser.

## Formatting and alignment

Cells accept inline Markdown such as bold text, links, and code. The editor escapes pipe characters so they stay inside the cell. Line breaks in imported CSV or spreadsheet cells become HTML line breaks. Default alignment leaves alignment up to the renderer.

When moving a table to another document, copy any reference-style link definitions the table uses as well.
