## Split a CSV file by rows

Use the CSV Splitter when an import tool accepts only a certain number of rows per file. Choose or drop a CSV, enter the limit under **Data rows per file**, then select **Split CSV**. Download the ZIP and extract it before importing the numbered CSV files in order.

## Example with 2,500 data rows

Set the limit to 1,000 to split `orders.csv` into `orders-part-1.csv`, `orders-part-2.csv`, and `orders-part-3.csv`. The parts contain 1,000, 1,000, and 500 data rows. Each also contains the original header, so you can import each file on its own. If your importer counts the header toward its limit, subtract one from that limit before splitting.

## Headers, multiline cells, and file formats

The first record is the header. Blank lines and line breaks inside quoted fields are interpreted as CSV. A delivery address or note with several lines in one quoted cell stays in the same data row. Values such as `00123` stay textually intact, even if a spreadsheet later displays them as numbers.

The splitter keeps the source separator and encoding for UTF-8 files and for UTF-16 files that have a byte-order mark. Your CSV and ZIP are processed in your browser. Use the [CSV Editor](../csv-editor/) to review column headings or inspect a file before splitting, or [Join CSV Files](../join-csv-files/) to combine tables by matching a column.
