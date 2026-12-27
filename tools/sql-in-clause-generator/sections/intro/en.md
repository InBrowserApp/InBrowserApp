## Turn a spreadsheet column into a SQL filter

Copy one column without the header and paste one value per line. Choose **IN** to match any listed value or **NOT IN** to exclude matches. Copy the fragment after the column name in your query. The generator works locally and does not connect to a database.

For example, paste these three product codes.

```text
0012
O'Brien
ACME, West
```

In text mode, the resulting filter fits into a query like this.

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

The apostrophe is doubled inside the SQL literal. The comma stays part of the last code. If your values are in a comma-separated row, first use the [list converter](/tools/comma-separated-list-converter/) to put each item on its own line.

## When should I use integers?

Keep **Text** for postal codes, account numbers with leading zeros and names. Enter raw values without SQL quotes. Integer mode accepts whole numbers with an optional sign and removes leading zeros. It keeps all digits of large IDs, but your database column must support their range.

Blank lines are skipped. Turn off trimming if surrounding spaces matter. Removing duplicates keeps the first occurrence after formatting. For longer lists, put each SQL value on its own line and use the [SQL formatter](/tools/sql-formatter-and-linter/) to format the rest of the query.

## How are NULL and backslashes handled?

In text mode, NULL becomes the string `'NULL'`. A database null requires `IS NULL`. To include rows with missing codes while excluding specific values, use a condition such as `code NOT IN ('A', 'B') OR code IS NULL`.

Use SQLite or PostgreSQL with `standard_conforming_strings` enabled. Backslashes remain literal. Other settings and databases can interpret them differently. For application code, bind values as query parameters. For large datasets, consider loading a staging table and joining it.
