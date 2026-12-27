## How to convert CSV to JSON Lines

Paste a spreadsheet range or open a UTF-8 CSV or TSV file. Check the detected separator against the preview. By default the first row supplies the JSON keys. Keep every header unique and nonblank. If the file starts with data, turn off the first-row option to generate keys such as `column1` and `column2`.

Each data record becomes a separate JSON object. Blank lines are skipped, while empty cells remain empty strings. Put quotes around fields that contain a separator or a line break. A line break inside a quoted field becomes an escape such as `\n`, keeping the object on one line. Conversion runs locally in your browser.

## Example with a product code

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

With value detection enabled, the quantities become numbers. The leading zero keeps each product code as text.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Leave detection off for account numbers and other identifiers. By default every value is a string. Detection recognizes JSON numbers and the lowercase literals `true`, `false` and `null`, even in quoted CSV fields. The converter writes numeric tokens directly, but some readers round large integers. Dates, decimal commas and values with surrounding spaces stay as text.

## When to use JSONL or NDJSON

[JSON Lines](https://jsonlines.org/) and NDJSON use a line break between records. Batch imports such as BigQuery can read one object at a time. The downloaded UTF-8 file has no byte order mark and ends with a newline. Copy and download include every record even when the preview is shortened.

Use the [JSONL viewer](../jsonl-viewer/) to inspect individual records. For an API that expects a single array, choose [CSV to JSON](../csv-to-json-converter/). To bring records back into a spreadsheet, use [JSONL to CSV](../jsonl-to-csv-converter/).
