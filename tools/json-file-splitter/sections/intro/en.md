## Split a JSON file into smaller files

Choose **Record count** for batch imports or **File size** for upload limits. Select the file, set the limit and download the ZIP. Extract it and import the numbered parts in order. Processing stays in your browser. Each part is valid on its own.

A JSON file must contain an array at the top level. With two records per file, `[1, 2, 3]` becomes `[1,2]` and `[3]`. For 2,500 records and a limit of 1,000, the three files contain **1,000**, **1,000** and **500** records. Nested arrays and objects stay with their parent record. Large IDs such as `9007199254740993` keep every digit.

## JSON arrays and JSON Lines

Use the `.json` extension for an array. For `.jsonl` or `.ndjson`, put one complete JSON value on each line. Blank lines are skipped. Each output keeps the input format. To change formats first, use the [JSON and JSONL converter](/tools/json-jsonl-converter/).

## How the size limit works

One KB is 1,000 bytes and one MB is 1,000,000 bytes. The limit includes array brackets and commas or the line break after each JSON Lines record. It applies to each extracted file. A character may take several UTF-8 bytes. If a single record cannot fit, increase the limit.

Use a UTF-8 file up to **100 MiB**. One ZIP can contain up to **2,000 files**. If you need more parts, raise the record count or size per file. To recombine arrays, use [Merge JSON Files](/tools/merge-json-files/) within its file and size limits.
