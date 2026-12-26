## How to combine two columns line by line

Paste a list into each column, in the same order. The first line of one list joins the first line of the other, the second joins the second, and so on. You can pair names with email addresses, join first and last names, or attach labels to product codes without a spreadsheet formula.

For example, paste these product codes and labels into separate columns. Choose **Custom** and enter `-` with a space on each side of the hyphen.

| First column | Second column | Merged text |
| ------------ | ------------- | ----------- |
| A01          | Blue          | A01 - Blue  |
| A02          |               | A02 -       |
| A03          | Red           | A03 - Red   |

The blank line keeps `Red` paired with `A03`. The second result still ends with the separator, including its final space.

## What happens if the lists have different lengths?

The longer list sets the number of output lines. Missing entries are empty, and the separator stays on every row. A single line break at the end of a column terminates the last line. Each additional break adds an empty row. Spaces and duplicate entries are preserved.

Choose **Tab** to paste into two spreadsheet columns, **Space** for names or **None** to join code fragments directly. Use **Swap columns** to reverse the order. Copy the result or download a UTF-8 text file. Values are plain text, so check untrusted data before pasting it into a spreadsheet that evaluates formulas.

## When the row order differs

If the lists are sorted differently, [join CSV files by a matching column](../join-csv-files/) such as a product ID. To pair each entry with every possible option, use the [List Combination Generator](../list-combination-generator/). To append whole documents one after another, [merge text files](../merge-text-files/).
