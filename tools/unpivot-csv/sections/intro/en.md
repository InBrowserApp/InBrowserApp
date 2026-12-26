## Convert a wide table to long format

Monthly sales reports often put each month in its own column. Many charts, databases and analysis tools need a single date column and a single value column. **Unpivoting** repeats the identifiers for each measurement. It preserves individual records without adding them together.

Paste a range from Excel or Google Sheets, or open a UTF-8 CSV or TSV file. Use a header row with a distinct name for each column. Check the columns to keep, such as product and store. Rename the two new columns if needed. The preview follows the original row order, then the original column order.

## Example with two months

For the headers `Product,Jan,Feb` and a row `Tea,12,9`, keep Product and name the new columns Month and Sales. The output rows are `Tea,Jan,12` and `Tea,Feb,9`. Ten products and twelve month columns produce **120 rows** when empty values are included.

Leave **Skip empty values** off to preserve missing measurements. Turning it on removes empty cells but keeps zero. For identifiers with leading zeros, import the downloaded CSV as text in your spreadsheet. The tool prefixes possible formulas with an apostrophe on export.

## When should I transpose or pivot instead?

Use the [CSV transposer](../csv-transposer/) to exchange the entire row and column axes. Use the [pivot table generator](../pivot-table-generator/) to summarize long records by group. For an Excel workbook, first copy the range or [export the worksheet to CSV](../spreadsheet-data-export/).
