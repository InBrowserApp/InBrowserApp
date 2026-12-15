## Add text before or after every line

Paste a list or a column from a spreadsheet. Enter a **prefix** to add text at the start of each line and a **suffix** to add text at the end. Leave either field empty to change just one side. Check the live result and copy it back to your editor.

- **Build links.** With the prefix `https://example.com/` and the suffix `.html`, the line `news` becomes `https://example.com/news.html`.
- **Make a bulleted list.** Enter a hyphen followed by a space as the prefix. The line `Tea` becomes `- Tea`.
- **Wrap each item.** Use a double quote in both fields to turn `blue` into `"blue"`. Quotes already inside an item stay as written.

## What happens to spaces and blank lines?

The tool keeps indentation, trailing spaces, duplicate entries and the original order. By default, empty lines and lines containing only whitespace stay unchanged. Turn off **Leave blank lines unchanged** to add the prefix and suffix to those lines too. A final line break ends the last line without adding another item.

The fields accept literal text. A dollar sign or backslash is copied as typed. For pattern-based changes, use the [Regex Tester & Replacer](/tools/regex-tester-replacer/). To sort items or remove duplicates first, use the [Text Line Sorter](/tools/text-line-sorter/).
