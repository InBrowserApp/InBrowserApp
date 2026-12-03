## How to join two CSV files by column

Open both CSV files and choose the matching column in each one. The headers can differ, such as `SKU` in a price list and `Product code` in an inventory export. Put column headings in the first populated row of both files. Choose **Join files** to combine the records.

Matching uses the exact values from the selected columns. For example, `0012` and `12` are different keys. Empty keys stay unmatched. Try the price and stock example to see a product with a matching inventory record, a product with no stock record, and stock for a product missing from the price list.

## Keep matches and find missing rows

The **Matched** view shows combined rows for successful matches. **First file only** and **Second file only** show records without a match in the other file. **All rows** includes both matches and unmatched records. The download uses the current view and includes every row in it, even when the preview shows only the first few.

The report combines the matching columns into one key column and adds a match status. It keeps other columns from both files and gives repeated headings distinct names. If a key is repeated, each matching pair gets a row. For example, one price row and two stock rows for the same SKU produce two joined rows.

## Use the CSV in a spreadsheet

The download is a UTF-8 CSV that can be imported into Excel, Google Sheets, or LibreOffice. Import identifier columns as text if you need to keep leading zeroes. Both input files are processed in your browser.
