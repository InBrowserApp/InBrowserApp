## Split an Excel sheet into multiple files

Open an XLSX workbook, choose a visible worksheet and select the column that identifies each group. Check the values, row counts and filenames before downloading the ZIP. Extract the archive to get one Excel file per group. Processing stays in your browser.

For example, an order list has three rows with regions East, West and East. Choose the region column to get two files. The East file contains the first and third orders in their original order. The West file contains only the second order. Each file starts with the same header.

## How rows are grouped

The first nonempty row is the header. Column letters help you distinguish duplicate or missing headings. Empty rows are skipped. Rows with an empty grouping cell go into a separate file. Text is case-sensitive and spaces matter. A number and the same digits stored as text are separate values. Files are numbered so similar names cannot overwrite each other.

Choose a column with up to 500 groups. If a unique order ID creates too many files, try a region or department instead. For existing worksheet tabs, use the [Excel Workbook Splitter](../excel-workbook-splitter/). For chunks of a fixed size, use the [CSV Splitter](../csv-splitter/).

## What the new workbooks contain

Each file contains the selected rows and their saved values and number formats. Formulas, links, comments, visual styles and charts are omitted. If formulas have no saved results, recalculate and save the workbook in Excel. Unmerge cells before splitting.

**Hidden and filtered rows and hidden columns are included and become visible.** Remove sensitive columns and check the exported files before sharing. Hidden sheets are skipped.
