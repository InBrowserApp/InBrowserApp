## How to redact fields in JSON

Paste a JSON object or array, or open a UTF-8 file. Choose **Find fields** to see the field names and how often they appear. Common names such as `email`, `password` and `access_token` are preselected. Search the list and check any other fields you want to hide. The search only filters the list. Your selections still apply to the entire document.

Review **Redacted JSON** before copying or downloading it. **Edit original** returns to the input. Processing runs locally in your browser.

## What happens to nested objects and arrays?

Selecting `email` replaces every value with that exact name, including inside arrays. For example, `{"user":{"email":"ada@example.com","id":42}}` becomes `{"user":{"email":"[REDACTED]","id":42}}`. The name `Email` is a separate choice. If a name occurs twice in the same object, both values are replaced.

Selecting `user` in the same example gives `{"user":"[REDACTED]"}`. The whole object is replaced by one string, so any selected fields inside it do not add to the replacement count. The same rule applies to arrays. Unselected values keep their original spelling, including large numeric identifiers.

## What should I check before sharing JSON?

Suggestions are based on field names. A private detail can still appear in a key, a URL, a message or a string containing more JSON. Read the result and check the fields your application uses. A placeholder changes the type of a number, object or array to a string. Use the redacted copy as an example and keep the original for applications that require the original types.
