## Generate Kotlin data classes from JSON

Paste a JSON object or array, or open a UTF-8 file. Choose a root type name, then copy the Kotlin code or download the `.kt` file. The generator runs in your browser. The code includes property names, so check them before sharing it.

For `{"user_id":42,"active":true}`, the generator creates an `@Serializable` data class with `val userId: Long` and `val active: Boolean`. The annotation `@SerialName("user_id")` keeps the JSON key intact. Nested objects get their own classes.

## Decode an API response

Enable the Kotlin serialization compiler plugin and add the `kotlinx-serialization-json` library. With the default type name and your JSON string in `text`, use this expression in your application.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

For a top-level array, `Response` is a type alias for a list. In `[{"id":1,"name":"Ada"},{"id":2}]`, the second record omits the name, so the item class uses `val name: String? = null`. If every record includes the key but some values are null, the property is nullable without a default.

## Check the inferred types

A sample cannot prove which fields are required. Strings stay strings, including dates. Integers that fit in 64 signed bits use `Long`. Decimal values may use `Double`, which can round numbers. Check precision before using the code for money. Empty arrays, mixed types and numbers outside supported ranges may need `JsonElement`.

Use the [JSON Schema Generator](../json-schema-generator/) to describe the data separately or [generate Java classes](../json-to-java/) for Jackson.
