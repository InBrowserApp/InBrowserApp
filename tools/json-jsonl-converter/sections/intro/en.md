## Convert a JSON array to JSON Lines

Choose **JSON → JSONL** and paste a JSON array. Select **Convert to JSONL** to put each item on its own line. Opening a UTF-8 file or loading the example runs the conversion immediately. A file ending in `.jsonl` or `.ndjson` selects the reverse direction.

For example, an API might return two events in one array:

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

The JSONL file contains two records. There are no brackets around the collection and no commas between lines.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Convert JSONL or NDJSON to a JSON array

Choose **JSONL → JSON** to combine log entries or exported records into a single array. Each nonblank line must contain one complete JSON value. An object, a string, a number, a boolean, `null` or an array can each be a record. A nested array stays together as one item.

The converter skips blank lines and reports the original line number if a record is incomplete. Fix the line and convert again, or open the [JSONL Viewer & Validator](/tools/jsonl-viewer/) to inspect individual records.

## What stays the same during conversion?

Record order, large integer IDs such as `9007199254740993`, and spaces inside strings are preserved. A line break inside a string must be escaped as `\n` so that the record fits on one line. A single JSON object becomes one line. Converting that line back gives an array containing the object. An empty array produces an empty JSONL file.

Files stay in your browser. Copy or download the complete result even when the preview is shortened. If you need a spreadsheet with one row per object, use the [JSONL to CSV Converter](/tools/jsonl-to-csv-converter/).
