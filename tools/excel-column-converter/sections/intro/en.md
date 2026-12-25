## Convert Excel column letters to numbers and back

Enter a column label such as `AA`, a number such as `27` or a cell reference such as `$AA$12`. All three identify the same column. Paste multiple entries to convert them in order. Copy the output you need to paste one value per row into a spreadsheet.

For example, `Z AA 52 $BC$7` gives the letters **Z, AA, AZ, BC** and the column numbers **26, 27, 52, 55**. The converter keeps duplicates and ignores the row when calculating the column. Use individual references without sheet names or ranges.

## Why does AA come after Z?

Excel assigns A through Z the values 1 through 26. Each position to the left is worth 26 times as much. For example, `BC = 2 × 26 + 3 = 55`. To convert a number back, subtract one before taking the remainder modulo 26. This lets a remainder of zero stand for A.

Modern Excel worksheets run from **A to XFD** (1 to 16384) and have up to 1048576 rows. Within Excel, `=COLUMN(BC7)` returns 55.

## Column numbers and zero-based indexes

Excel counts the first column as 1. Many programming languages count the first element of an array as 0, so BC corresponds to index 54 in a row starting at A. For a selection starting later, subtract the first column number of that selection instead.

Use the [Excel viewer](/tools/xlsx-viewer/) to check a workbook or the [CSV editor](/tools/csv-editor/) to inspect the order of fields in a data file.
