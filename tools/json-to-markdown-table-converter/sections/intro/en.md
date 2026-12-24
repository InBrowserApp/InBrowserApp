## Turn a JSON array into a Markdown table

Paste an array of objects or open a UTF-8 JSON file. Each object becomes a row. Fields found later in the array also get columns. Check the preview, then copy the Markdown into a GitHub README, issue or pull request. You can also download a `.md` file.

For example, `[{"name":"Maya","score":0},{"name":"Leo"}]` creates two rows with columns for `name` and `score`. Maya’s score is `0`. Leo’s cell is blank because the field is missing. An explicit `null` appears as the text `null`. Large numeric IDs keep their digits.

## Nested fields and arrays

With expansion on, `{"contact":{"city":"Oslo"}}` creates a column named `contact.city`. A dot in a literal key is marked with a backslash to distinguish it from a nested path. Turn expansion off to keep the object as compact JSON. Arrays always stay in a single cell.

If the response wraps the records in a field such as `data`, copy just that array. Use the [JSON Formatter](/tools/json-formatter/) to inspect the structure first.

## What happens to Markdown characters?

The converter escapes pipes and formatting characters so a value like `A|B` stays in one cell. Line breaks in strings become `<br>`. The preview shows the data. Rendering details such as automatic links depend on the destination. Use the [Markdown Table Editor](/tools/markdown-table-editor/) to change alignment or edit individual cells.

Processing stays in your browser. Input is limited to 64 KiB, 50 columns and 2,000 data cells, including empty cells.
