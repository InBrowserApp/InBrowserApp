## Generate a Go struct from JSON

Paste a JSON object or array, or open a local file. Choose an exported type name such as `User`. Copy the declaration into your package or download a complete Go source file and adjust its package name. Processing stays in your browser.

For example, `{"user_id":42,"active":true}` generates these fields. The tags keep the original JSON keys when Go reads the data.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## How are arrays and missing fields handled?

The generator examines all array items and combines object fields. Nested objects use inline structs. A field that is missing or sometimes null gets a pointer when its type is known. Missing fields also get `omitempty`. When decoding into a new struct, both missing and null values can become nil.

Numbers use `json.Number` to keep large IDs precise. Import `encoding/json` and call `Int64()` or `Float64()` as needed, checking the error. Strings, including dates, stay strings.

## What should I review?

Empty arrays, mixed types and null-only samples leave some types unknown, so the code uses `any` (Go 1.18 or later). Objects with keys that cannot be represented as tags, such as keys containing commas, use `map[string]any`. For numbers inside `any`, use `Decoder.UseNumber()` to avoid rounding.

Review the inferred types against your API contract. A sample cannot guarantee which fields are required. Use the [JSON Schema generator](/tools/json-schema-generator/) to explore a schema.
