## How to extract numbers from a string

Paste text from a spreadsheet, product list or message. **Digit groups** lists each uninterrupted run of digits, including digits inside words. For example, `A007 B12 A007` produces `007`, `12` and `007` on separate lines. Turn on **Remove duplicates** to keep only the first occurrence of each exact match. The codes `007` and `7` stay distinct.

## Keep signs and decimal places

Choose **Decimal point** for `-1,234.50` or **Decimal comma** for `-1.234,50`. The other punctuation mark can group thousands in sets of three. Spaces separate numbers. In decimal point mode, `1,234` is one number. If you meant two items, use `1, 234` or switch to digit groups.

A sign directly before a number is kept unless it follows a letter or digit. For example, `A-12` gives `12` and `3-5` gives `3` and `5`. Dates, fractions and scientific notation are not interpreted. For example, `2e3` gives `2` and `3`. Use the [Phone Number Extractor](../phone-number-extractor/) to keep telephone numbers together.

## Copy a column or download a text file

The list keeps the original digits, separators and order. Format the destination spreadsheet column as text before pasting to preserve leading zeros and long IDs. For a single row, pass the result to the [Comma-Separated List Converter](../comma-separated-list-converter/). Processing stays in your browser.
