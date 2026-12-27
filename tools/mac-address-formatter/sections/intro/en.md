## Convert MAC addresses between formats

Paste one 48-bit MAC address per line. You can mix formats across lines. Choose an output pattern and switch to lowercase if needed. Copy the formatted column into a spreadsheet or download a text file. The list stays in your browser.

For example, a Windows inventory export might show `00-00-5E-00-53-AB`, while a Cisco switch lists the same address as `0000.5e00.53ab`. To compare the two lists, format both the same way and use the [list comparer](../list-comparer/).

## Four ways to write the same address

- **Colons** separate six bytes, as in `00:00:5E:00:53:AB`.
- **Hyphens** also separate bytes, as in `00-00-5E-00-53-AB`.
- **Cisco dots** separate three groups of four digits, as in `0000.5E00.53AB`.
- **Plain hexadecimal** uses all 12 digits without separators, as in `00005E0053AB`.

Changing the separators or letter case leaves all 48 bits intact. Leading zeros, duplicates and the order of nonblank rows are preserved. Format spreadsheet cells as text before pasting to prevent automatic number conversion.

## Why is a line invalid?

Use digits `0–9` and letters `A–F` or `a–f`. Check for missing zeros, mixed separators or extra columns. A vendor prefix or a 64-bit identifier is not a complete 48-bit address. Select the first invalid line to correct it before exporting. Each batch can contain up to 5,000 addresses and 100,000 characters.

The formatter checks syntax only. It does not verify device ownership or change network settings. To check a registered prefix, use [MAC address lookup](../mac-address-lookup/).
