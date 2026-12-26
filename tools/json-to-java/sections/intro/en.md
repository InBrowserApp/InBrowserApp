## Generate Java classes from an API response

Paste a JSON object or array, or open a UTF-8 file. Set the public class name, then copy the code or download the matching `.java` file. Processing stays in your browser. The code includes property names and inferred types, so review those names before sharing it.

For example, `{"user_id":42,"active":true}` produces public fields `Long userId` and `Boolean active`. Jackson’s `@JsonProperty("user_id")` maps the original key to the Java field. Nested objects become static classes in the same file.

## Read the JSON with Jackson

Add Jackson Databind 2.x to your project. With the default class name and a string named `json`, use this inside a method that handles `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

A top-level array generates an `ArrayList` subclass. For `[{"id":1,"name":"Ada"},{"id":2}]`, both records contribute to the item class. The second item’s `name` is null. Missing fields and explicit nulls can have the same Java value.

## Check the inferred types

Strings stay strings, including dates and IDs with leading zeros. Integers use `Long` or `BigInteger`, and decimal values use `BigDecimal`. Empty arrays, null-only fields and mixed types may need `JsonNode`. Check these against your API documentation. Empty property names are unsupported.

A sample cannot prove which fields are required. Use the [JSON Schema generator](../json-schema-generator/) to describe the structure separately or [generate TypeScript types](../json-to-typescript-zod/) for a web client.
