## How to remove duplicate rows from a CSV

Paste a spreadsheet range or open a UTF-8 file. Check the separator in the preview, especially when decimal commas occur in the data. Override automatic detection if the columns look wrong. Turn off **First row is a header** if the first record contains data. Blank lines are skipped, but quoted line breaks belong to their field.

**Entire row** compares every field. To find repeated orders or contacts, choose **Selected columns** and select an order ID or an email address. Select several columns to form a combined key, such as an order ID and an item code. If any selected field is empty, that row is kept separately to avoid merging unrelated records.

## Which record should I keep?

Suppose the rows are `A7,Tea,2`, `B8,Coffee,1` and `A7,Tea,5`. All three are distinct as whole rows. Matching on the first column and keeping the last occurrence leaves `B8,Coffee,1` followed by `A7,Tea,5`. The removed view contains `A7,Tea,2`. Last means last in the input, so check the order before using it for updates.

Matching is exact. Case, spaces and leading zeros matter. Values such as `007` and `7` stay distinct. Use the [CSV editor](/tools/csv-editor/) to correct inconsistent entries before comparing.

## Review and export

Switch between kept and removed rows to preview the first ten of each. Copy or download exports every row in the active set in source order, with the same separator and optional header. Quoting may change. Formula-like text is preserved, so import unfamiliar files into a spreadsheet as text.

Processing stays in this browser. The limit is 256 KiB of UTF-8 text, 100 columns and 50,000 cells including the header. To clean several exports together, [merge the CSV files](/tools/merge-csv-files/) first.
