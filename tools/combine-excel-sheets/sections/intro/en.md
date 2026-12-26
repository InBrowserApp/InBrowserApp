## How to combine Excel worksheets into one sheet

Open an XLSX workbook and choose the tabs to append. Check the row counts and the first record from each selected sheet. Turn on source sheet names if you need to trace each row back to its tab, then download the combined workbook.

Rows follow the original tab order. Duplicate records stay in the output. To combine separate files first, use [Merge Excel Files](../merge-excel-files/). To split a workbook into individual files, use the [Excel Workbook Splitter](../excel-workbook-splitter/).

## What happens if the columns differ?

The first nonempty row of each sheet supplies the headings. If January has `ID, Item, Units` and February has `Item, ID, Region`, the result has `ID, Item, Units, Region`. February’s IDs line up with January’s IDs, and missing fields stay blank. The optional `source_sheet` column identifies the original tab. A suffix avoids a name conflict.

Use one table per tab with unique text headings. Leading and trailing spaces are ignored, but `SKU` and `sku` are different columns. Remove title rows, unmerge cells and label any unnamed columns. Empty rows are skipped. Deselect summary tabs to avoid including totals as records.

## What is saved in the download?

The new XLSX contains values and number formats. Formulas become their last saved results. Recalculate and save in Excel first if results are missing or outdated. Charts, styles, comments and links are omitted.

Hidden tabs are excluded. **Hidden rows and columns on selected sheets become visible.** Check the result before sharing it. The workbook is processed locally in your browser.
