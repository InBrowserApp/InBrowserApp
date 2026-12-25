## Generate C# classes from a JSON response

Paste a JSON object or array, or open a UTF-8 JSON file. Choose a root class name, then copy the code or download `Models.cs`. Generation runs in your browser. Property names appear in the source, so check them before sharing it.

For example, `{"user_id":42,"isActive":true}` produces a `long` property named `UserId` and a `bool` property named `IsActive`. The `JsonPropertyName` attributes keep the original JSON keys even when C# names need to change.

## Read the data with System.Text.Json

Add the generated file to a .NET 8 project. With the default class name and a string named `json`, deserialize it like this:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

A top-level array generates a collection class. For `[{"id":1,"name":"Ada"},{"id":2}]`, the generator checks both records and makes `Name` nullable because the second record omits it. A missing property and an explicit null can both become null in C#.

## Check the inferred types

Strings stay strings, including dates and identifiers with leading zeros. Ordinary whole numbers use `long` and common fractional numbers use `decimal`. Empty arrays, null-only fields, incompatible values and numbers outside the supported precision can produce `JsonElement`. Review those fields against the API documentation.

A sample cannot establish every required field or future value. Test with more responses before relying on the model. Use the [JSON Schema generator](../json-schema-generator/) to describe the data separately, or [JSON to TypeScript](../json-to-typescript-zod/) for a web client.
