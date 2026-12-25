## Turn an API response into SQL rows

Paste a JSON object or an array of objects, or open a UTF-8 file. Choose the database that will run the statements and enter an existing table name without surrounding quotes. Enter the schema separately if needed. Review the preview before you copy or download the SQL. The converter runs locally and never connects to your database.

For example, with SQLite and the table `users`, this input

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

produces

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## How JSON values map to SQL

Each distinct top-level key becomes a quoted column name. A missing key and JSON `null` both produce SQL `NULL`, so a missing field does not trigger a column default. Empty strings stay empty. SQLite treats ASCII column names that differ only in case as identical.

Numbers are emitted as written. The database and column type determine the stored precision. Keep identifiers like `"0012"` as strings in text columns. Booleans become `TRUE` or `FALSE` in PostgreSQL and `1` or `0` in SQLite.

Nested objects and arrays stay together as JSON text. To split nested properties into columns, use the [JSON flattener](../json-flattener/) first. For spreadsheet data, use the [CSV to SQL converter](../csv-to-sql-insert-converter/).

The output uses batches of up to 500 rows. Check column types, constraints and permissions before running it. Repeating an insert can duplicate data or violate a unique constraint.
