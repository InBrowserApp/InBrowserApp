## How to escape text for JSON

Type or paste into **Plain text**. **JSON string** shows a complete value with double quotes, ready to paste after a key such as `"message":`. For example, `She said "Hi".` becomes `"She said \"Hi\"."`. Use **Copy string** to copy exactly what you see. The text stays in this browser tab.

A double quote becomes `\"`, a backslash becomes `\\`, a line break becomes `\n` and a tab becomes `\t`. The Windows path `C:\notes\plan.txt` becomes `"C:\\notes\\plan.txt"`. Doubling the backslashes keeps the first `\n` in the path from turning into a line break. Ordinary letters and emoji can stay as they are in JSON.

## How to unescape a JSON string

Paste a value from a log or API response into **JSON string**. You can include the outer double quotes or paste just the characters between them. Both `"first\nsecond"` and `first\nsecond` give two lines. **Copy text** copies those lines without the surrounding quotes.

The tool decodes one layer at a time. For example, `"first\\nsecond"` gives the single line `first\nsecond` with a literal backslash and the letter `n`. If you get an error, check for an unfinished escape, a raw line break or an unescaped double quote. A Unicode escape such as `\u00E9` needs four hexadecimal digits.

## How to put JSON inside another JSON value

Some APIs expect a string containing an entire JSON document. Paste `{"id":42}` into **Plain text** to get `"{\"id\":42}"`. This treats the document as text, preserving its spaces, line breaks and number spelling. It does not validate or reformat the inner document.

Use the [JSON Formatter](/tools/json-formatter/) to check and indent a whole object or array. To convert letters into Unicode code point notation such as `U+00E9`, use [Unicode Escape / Unescape](/tools/unicode-escape-unescape/).
