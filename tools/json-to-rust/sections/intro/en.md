## Generate Rust structs from JSON

Paste an API response or open a UTF-8 JSON file. Choose a root type name, then copy the Rust code or download a `.rs` file. The generator runs locally. Sample values stay out of the code, but the original keys are included.

For `{"userId":42,"active":true}`, the struct has fields `user_id: i64` and `active: bool`. The attribute `#[serde(rename = "userId")]` preserves the JSON key. Nested objects get their own structs.

## Deserialize a response with Serde

In your Cargo project, run `cargo add serde --features derive` and `cargo add serde_json`. With the default root name, use `serde_json::from_str::<Response>(text)` to parse a JSON string. Handle the returned `Result` in your application.

For a top-level array, `Response` is a type alias for a `Vec`. In `[{"id":1,"name":"Ada"},{"id":2}]`, the second item omits the name. The field becomes `Option<String>`. Missing and null values both deserialize to `None`, which serializes as `null` by default.

## Check the inferred types

Integers use `i64` or `u64` when possible. Floating-point values use `f64`, which can round decimals. Mixed types, empty arrays and fields seen only as null may need `serde_json::Value`. Very large numbers may lose precision or exceed the parser’s range. Check additional samples before relying on the generated types. If the JSON fails to parse, inspect it with the [JSON formatter](../json-formatter/).
