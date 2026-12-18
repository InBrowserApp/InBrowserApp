## How to reverse text

Paste text and choose what to reverse. The result updates as you type. Use **Copy result** to paste it into a document or spreadsheet. The text stays in your browser.

- **Entire text** reads from the last character to the first, including line breaks. For example, `Hello!` becomes `!olleH`.
- **Characters on each line** writes each line backwards without moving it. Use this for a column of short strings.
- **Word order on each line** turns `one two three` into `three two one`. Words are groups of non-space characters. Punctuation travels with the word, while the gaps, including tabs and repeated spaces, stay in order.
- **Line order** puts the last row first. For example, reverse a log to read the oldest entry first. Blank rows and duplicates are kept. A final newline stays at the end in this mode.

## What happens to emoji and right-to-left text?

Character reversal uses the browser’s Unicode grapheme boundaries. A letter and its combining accent or an emoji with a skin tone usually move as one unit. The text fields normalize line endings to LF.

Reversing changes the stored character order. The browser still applies normal reading directions to mixed Arabic, Hebrew, Latin and numeric text.

To alphabetize a list, use the [Text Line Sorter](/tools/text-line-sorter/). To put items in a random order, try the [List Randomizer](/tools/list-randomizer/).
