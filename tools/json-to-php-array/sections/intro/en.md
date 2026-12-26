## Convert JSON to an associative array in PHP

Paste a JSON object or array, or open a UTF-8 JSON file. Conversion runs in your browser. **Copy array** gives you an expression to paste after an assignment such as `$data =`. Add a semicolon to finish the statement. The generated code includes the actual values, so check for private data before sharing it.

For example, `{"id":"007","roles":["editor"],"active":true}` gives this PHP array.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Load a configuration file or test fixture

Choose **Download .php** to save `data.php`. The file starts with `<?php` and returns the array. Review the file, then place it beside your script and load it with `$data = require __DIR__ . '/data.php';`. For a live API response, decode the JSON at runtime with `json_decode($json, true)` instead.

## How PHP handles keys and numbers

JSON objects become associative arrays, and lists use indexes starting at zero. Both `{}` and `[]` become `[]`. PHP converts a key like `"8"` to the integer `8` but keeps `"08"` as a string. Encoding the result back to JSON may change an object with consecutive integer keys into a list.

The output targets 64-bit PHP 7 or later. Quoted IDs keep leading zeros. Decimal and exponent values use floating point and can round. Dollar signs, quotation marks and backslashes are escaped inside strings. Use the [JSON Formatter](../json-formatter/) to inspect the input or [convert JSON to SQL INSERT statements](../json-to-sql-insert-converter/) for database fixtures.
