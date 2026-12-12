## How to merge CSV files with one header

Choose two or more CSV or TSV files, or drop them together. The first row of each file supplies the column names. The preview shows how the data lines up. Use the arrows to move a file earlier or later, then select **Download merged CSV**. Rows within each file stay in their original order, including duplicates.

## What if the columns are in a different order?

Try the monthly reports. January has `Order ID,Item,Units`. February has `Item,Order ID,Region`. The combined file has four columns in this order, `Order ID,Item,Units,Region`. February’s order numbers go under `Order ID`, even though that column moved. January’s region and February’s units stay blank.

Columns appear in the order they are first seen. Spaces around a heading are ignored, but `SKU` and `sku` are separate columns. Rename blank or repeated headings in the [CSV Editor](../csv-editor/) before merging. To trace a row back to its report, select **Include the source filename in each row**. A new column named `source_file` is added, with a numeric suffix if that name is taken.

## Appending rows or matching records by ID?

Append rows when each file contains another batch of the same kind of record, such as orders from different months. If you have orders in one file and customer details in another, use [Join CSV Files by Column](../join-csv-files/) to match them by customer ID. To divide the combined file into smaller imports, use the [CSV Splitter](../csv-splitter/).

## Which CSV formats work?

Use UTF-8 or UTF-16 with a byte-order mark. The tool detects common separators including commas, semicolons, tabs and vertical bars. If decimal commas confuse detection, put `sep=;` on its own line above the header to force a semicolon separator. It keeps quoted line breaks inside a cell and skips empty lines. The download is a comma-separated UTF-8 file with a byte-order mark. Values such as `00123` keep their zeros in the CSV. Import that column as text to keep the zeros visible in a spreadsheet.

The merge runs in your browser. Cell values are preserved, including text that a spreadsheet might run as a formula. Review files from unfamiliar sources before opening the result in a spreadsheet.
