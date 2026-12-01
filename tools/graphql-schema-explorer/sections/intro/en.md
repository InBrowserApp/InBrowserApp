## Open a GraphQL schema

Paste GraphQL Schema Definition Language (SDL), open a schema file, or import a GraphQL introspection result in JSON. Choose **Explore schema** to browse the types and custom directives. This works with saved schemas and APIs that you cannot reach from the browser.

## Follow a field to its type

Choose **Use sample** and open the query root. Find the `book` field, check its required `id: ID!` argument, and select `Book` to see the fields you can request. A trailing `!` marks a non-null type. Brackets such as `[Book!]!` mark a list and show whether the list and its elements may be null.

## Read introspection JSON

Open the saved introspection result from your GraphQL client. The explorer accepts the JSON object with `__schema` or a response with `data.__schema`. A normal GraphQL query response contains records rather than schema information. Use the client's schema export or introspection query to get a file that describes the API.
