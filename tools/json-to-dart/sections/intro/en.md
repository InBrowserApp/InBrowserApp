## Generate Dart models for Flutter

Paste an API response or open a UTF-8 JSON file. Set the root type name and copy the code into your project or download the `.dart` file. The generator runs locally and keeps the original JSON keys in the code. Check the keys before sharing it.

For `{"user_id":42,"active":true}`, the class has final fields `int userId` and `bool active`. The `fromJson` factory reads `user_id`, and `toJson` writes the same key. Nested objects get their own classes.

## Decode and encode a response

The generated Dart 3 code uses `dart:convert`. You can use it without installing packages or running a build step. With the default name and a JSON string in `text`, call these helpers in your app.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

For `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` is an alias for `List<ResponseItem>`. The second item has no name, so `name` becomes `String?`. A missing field can be written back as `null`.

## Check the inferred types

A sample cannot establish every possible API response. Strings stay strings, including dates. Empty lists and incompatible values can lead to `Object?`. Review large identifiers and decimal amounts because JSON decoding can lose precision, especially on the web. Consider sending identifiers as strings.

Check more examples with the [JSON Formatter](../json-formatter/) or describe the expected structure with the [JSON Schema Generator](../json-schema-generator/).
