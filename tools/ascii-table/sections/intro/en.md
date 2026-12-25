## How to read the ASCII table

Search for `A`, decimal `65`, hex `0x41`, octal `0o101` or binary `0b01000001` to find the same character. Case matters for single letters. Lowercase `a` is 97. The digit `7` has code 55, while code 7 is BEL.

ASCII uses seven bits. The binary column adds a leading zero to show one byte. For longer strings, use the [Text to Binary Converter](/tools/text-to-binary-converter/).

## Tabs, spaces and line endings

Codes 0–31 and 127 (DEL) are nonprinting. The printable range starts at space (32) and ends at `~` (126). A horizontal tab (HT) is one character with code 9, even when it looks like several spaces.

Unix line endings use LF (10). Windows text often uses CR (13) followed by LF (10). Copied rows show abbreviations for these characters and for space, so the codes stay visible.

## What about codes above 127?

There is no single extended ASCII table. Byte 0x80 represents the euro sign in Windows-1252, but in UTF-8 the same symbol takes three bytes, `E2 82 AC`. UTF-8 preserves the original 128 ASCII values.
