## Convert a column to a comma-separated list

Paste a column of product codes from Excel or Google Sheets. With one item per line as input and a comma as output, the three lines `0012`, `0085` and `0012` become `0012,0085,0012`. The order, leading zeros and duplicates stay intact.

Use **Swap separators** to change the direction without replacing your original text. To paste a row across spreadsheet cells, choose a tab as the output separator. If you need to turn an entire table sideways, use the [CSV Transposer](/tools/csv-transposer/).

## How do I split a list that contains commas in names?

Choose a comma as the input separator and one item per line as the output. The list `"Lee, Sam",Robin` gives two lines. The first one contains `Lee, Sam` and the second contains `Robin`. Put the opening quote at the start of the field. Inside a quoted value, write a double quote twice, as in `"Size ""M"""`.

In line mode each line is literal text. For other separators, the converter reads quoted fields and combines rows in order. If a quoted item spans multiple lines, choose a delimited output to keep it in one field.

## Keep or clean up empty items

By default, the converter trims spaces around each item and skips empty items. To keep a gap in `A,,C`, turn off **Skip empty items**. To keep indentation, also turn off trimming. Use the [Text Line Sorter](/tools/text-line-sorter/) to sort lines or remove duplicates.

If you paste untrusted text into a spreadsheet, use plain text cells. Some spreadsheet apps interpret values starting with `=` as formulas.
