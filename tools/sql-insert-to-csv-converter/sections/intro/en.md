## Convert INSERT statements to CSV

Paste one or more `INSERT INTO` statements or open a UTF-8 SQL file. Conversion runs in your browser without connecting to a database. The preview updates as you edit. Copy or download the full CSV to review seed data in a spreadsheet.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

The column list supplies the header. Without it, the CSV starts with the first data row. Keep the table name, optional schema, column order and identifier quoting consistent across statements. Separate statements with a semicolon.

## Which SQL can I use?

Use plain `INSERT INTO … VALUES` with decimal numbers, booleans, `NULL` and single-quoted strings. Double an apostrophe inside a string. Commas and line breaks inside strings stay in the same field. Backslashes in ordinary strings are literal. For PostgreSQL escape strings, only doubled backslashes and escaped apostrophes are supported. Use double quotes or backticks around identifiers that contain spaces.

This tool reads literal rows. It cannot run queries, evaluate functions, apply defaults or restore a database dump. Remove schema definitions and other statements first. For an actual SQLite database, open the [SQLite viewer](/tools/sqlite-viewer/). To generate statements from spreadsheet rows, use [CSV to SQL INSERT](/tools/csv-to-sql-insert-converter/).

## NULL, text and spreadsheet formulas

By default SQL `NULL` and an empty string both produce an empty field. The NULL option writes the text `NULL` for missing values, which then looks the same as the literal string `'NULL'`. CSV does not store database types.

Formula protection adds an apostrophe to text that could trigger spreadsheet formulas. Disable it only for trusted input if you need the original text. Import identifiers as text in your spreadsheet to keep leading zeros and long numbers. The [CSV editor](/tools/csv-editor/) can help you inspect the exported fields.
