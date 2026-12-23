## How to generate text from CSV rows

Paste a range from a spreadsheet or open a UTF-8 CSV or TSV file. Include the column names in the first row. Write your message and select a column to insert its placeholder at the cursor. Each row fills the same template once, in the original order.

For example, start with this table.

```csv
Name,Order
Mina,0042
Alex,0075
```

With `Hello {{Name}}, your order {{Order}} is ready.` the first message reads **Hello Mina, your order 0042 is ready.** The next uses Alex and 0075. Choose a blank line between notices, or a single line break for a product list. Copy the results or download one TXT file.

## How placeholders work

Column names are case-sensitive. Spaces around a name are trimmed. Internal spaces are allowed, as in `{{First name}}`. Keep headers unique and avoid braces and line breaks in them. Empty cells insert nothing. Values stay as text, so leading zeros survive and a value containing another placeholder is never expanded again.

Use quotes around CSV cells containing commas or line breaks. Blank lines between records are skipped. If the columns look wrong, check the separator or correct the data in the [CSV Editor](/tools/csv-editor/).

## Plain text mail merge

Use this for reminders, catalog descriptions or reference lists. Processing stays in the browser. The tool does not send messages or run template code. Review the output before sharing it. To create a separate formatted document for each row, use the [Word Template Filler](/tools/word-template-filler/).
