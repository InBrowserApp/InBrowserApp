## Split a CSV file by size or row count

Choose **File size** when an upload form limits the size of each CSV. Choose **Row count** when the importer limits the number of records. Select **Split CSV**, download the ZIP and extract the numbered files before importing them in order.

## How to split a CSV into files of 5 MB or less

Set **Maximum size per CSV** to `5` and select **MB**. Each extracted file can contain up to 5,000,000 bytes. For a 500 KB limit, select **KB** and enter `500`. One KB is 1,000 bytes. The limit applies to each CSV before compression, so the ZIP itself may be larger or smaller.

Every part includes the header. The splitter counts the actual encoded bytes, including quotation marks, line endings, any byte-order mark and the separator directive if present. When the next record would exceed the limit, it starts a new file. A long note can make one part contain fewer rows than another. If a record and its header cannot fit in an empty part, the message identifies the data row and the bytes it needs. Increase the limit or edit that row before trying again.

## Example with 2,500 data rows

Set the limit to 1,000 to split `orders.csv` into `orders-part-1.csv`, `orders-part-2.csv`, and `orders-part-3.csv`. The parts contain 1,000, 1,000, and 500 data rows. Each also contains the original header, so you can import each file on its own. If your importer counts the header toward its limit, subtract one from that limit before splitting.

## Headers, multiline cells, and file formats

The first record is the header. Blank lines and line breaks inside quoted fields are interpreted as CSV. A delivery address or note with several lines in one quoted cell stays in the same data row. Values such as `00123` stay textually intact, even if a spreadsheet later displays them as numbers.

The splitter keeps the source separator and encoding for UTF-8 files and for UTF-16 files that have a byte-order mark. Your CSV and ZIP are processed in your browser. Use the [CSV Editor](../csv-editor/) to check column headings or edit a long record. To put the parts back together, use [Merge CSV Files](../merge-csv-files/) and keep the files in numeric order.
