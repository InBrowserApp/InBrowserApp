## Flatten JSON into key paths

Paste an API response or open a UTF-8 file. **Flatten** turns nested fields into a single JSON object. For example, `{"user":{"name":"Maya"},"tags":["web","app"]}` becomes `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. This makes it easier to compare fields across responses or edit translation keys. To put records into spreadsheet columns, use the [JSON to CSV converter](/tools/json-to-csv-converter/).

## Restore objects and arrays

Choose **Unflatten** to rebuild nested JSON from a flat object, or use the result as input to reverse the conversion. A dot separates object keys. Array indexes start at zero and go in brackets. A top-level array uses paths like `[0].name`. The path `items.0` refers to an object key named `0`, while `items[0]` refers to an array element.

Use a quoted key in brackets for a literal dot, bracket or empty name. For example, the path `["a.b"]` represents one key. In JSON the quotes need escaping, as in `{"[\"a.b\"]":1}`. The tool preserves large numbers, nulls, empty objects and empty arrays. An empty root array stays `[]`.

## Why can a conversion fail?

Each flat value must be a scalar, an empty object or an empty array. Duplicate keys, missing array indexes and conflicts such as `a` together with `a.b` are rejected to prevent data loss. Use the [JSON formatter](/tools/json-formatter/) to inspect the input. All processing stays in the browser. Input and output are each limited to 1 MiB, with up to 64 levels and 50,000 nodes.
