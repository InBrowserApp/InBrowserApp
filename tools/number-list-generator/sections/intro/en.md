## Generate sequential numbers for a spreadsheet

Enter the start, end and step. Keep **New line** to paste one number per row into a spreadsheet column. Choose **Tab** for a single row across several columns. A comma adds a comma and a space between items for an inline list.

For serial numbers, enter `007` as the start, `012` as the end and `2` as the step. Add `INV-` as the prefix and `.txt` as the suffix. The list contains `INV-007.txt`, `INV-009.txt` and `INV-011.txt`. Each name is text. The download saves them in one TXT file.

## Why is the last number sometimes missing?

The end is a limit. It appears only when a step lands on it. From 10 down to 1 with a step of 2, you get `10, 8, 6, 4, 2`. Keep the step positive in either direction. Equal endpoints produce one item.

## Keep leading zeros when pasting

Leading zeros on either endpoint set the minimum digit width. Use `001` to get three digits, or `1` to start without padding. Format the destination cells as text before pasting so the spreadsheet keeps the zeros.

To number lines you already have, use [Add Line Numbers](/tools/add-line-numbers/). For values chosen by chance, use the [Random Number Generator](/tools/random-number-generator/).
