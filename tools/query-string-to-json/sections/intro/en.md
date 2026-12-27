## Convert URL parameters to JSON

Paste a query string, a form body encoded as `application/x-www-form-urlencoded` or a full HTTP or HTTPS URL. The result updates as you type. Only the query is converted. The page address and any fragment after `#` are left out. Conversion happens in your browser without opening the URL or uploading the data.

For example, `?q=C%2B%2B+guide&tag=web&tag=api&page=02` becomes `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. This is useful when reproducing an API request or checking a filter that accepts several values.

- A plus sign represents a space. Use `%2B` for a literal plus sign, `%26` for an ampersand inside a value and `%23` for a hash sign. Values are decoded once using UTF-8.
- A key without a value, such as `flag` or `flag=`, produces an empty string. Numbers and booleans remain text, so IDs such as `007` keep their leading zeros.
- Repeated keys form arrays in the order their values appear. Brackets and dots are part of the key. For example, `item[]=a&item[]=b` produces `{"item[]":["a","b"]}`.

## Convert JSON back to a query string

Use Swap to put the result in the input box, or switch direction before pasting JSON. Enter a flat object such as `{"active":true,"id":[7,8]}`. The result is `active=true&id=7&id=8` without a leading question mark. Use the [URL builder](../url-parser-builder/) to combine it with a page address.

Arrays become repeated parameters. Nested objects, nulls and empty arrays have no single standard form representation. Choose the format your API expects before converting them. For a JSON string embedded in one parameter, use the [URL component encoder](../url-component-encoder-decoder/) instead.

## What changes on a round trip?

A single value becomes a string even if it started as a number or a one-element array. Values with the same key are grouped together, and spaces are written as `+`. The spelling and order of parameters can change. Keep the original URL if a service requires an exact match, for example on a signed download link.
