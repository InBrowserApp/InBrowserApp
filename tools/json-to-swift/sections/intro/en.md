## Generate Swift structs from JSON

Paste a JSON object or array, or open a UTF-8 file. Set the root type name and copy the code into Xcode or download the `.swift` file. The generator runs in your browser. It includes JSON keys in the code, so review them before sharing.

For `{"user_id":42,"active":true}`, the generated struct has `let userId: Int64` and `let active: Bool`. A `CodingKeys` enum maps `userId` to `"user_id"`. Use the default key decoding strategy so that these mappings apply to the original keys.

## Decode an API response

With the default name and your JSON in a Foundation `Data` value called `data`, decode it in a throwing function.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

For `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` is a type alias for an array. The second record has no name, so the item struct uses `let name: String?`. Both a missing key and an explicit `null` decode to `nil`. Encoding the model again can omit those keys.

## Review the inferred types

A sample cannot prove that a field is always present. Dates stay strings. Signed 64-bit integers use `Int64`. Decimal numbers can round when decoded as `Double`. Check money and large identifiers against the API contract. Empty arrays, mixed values and null-only fields may use the included `JSONValue` type. Very large numbers can exceed decoder limits.

Use the [JSON Schema Generator](../json-schema-generator/) to describe the response separately or [generate Kotlin data classes](../json-to-kotlin/) for an Android client.
