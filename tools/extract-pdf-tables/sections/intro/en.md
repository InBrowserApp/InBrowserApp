## How to extract a table from a PDF

Open a PDF invoice, bank statement, or report. Go to the page with the table and draw a box around its headers and rows. Choose **Use whole page** when the page contains only the table.

Check the **Table preview** to see how the data will look in a spreadsheet. If two columns appear together or a value falls in the wrong column, open **Adjust column dividers** and move the divider to the gap between them. Select **Download Excel** for an editable XLSX workbook or **Download CSV** for a UTF-8 file you can import into another application.

## Combine a table across PDF pages

If a statement or report repeats the same table layout, open the first page of the table. Select its header and rows, keeping page numbers and footers outside the box. Check the column dividers, choose **Combine pages**, set **Last page** and select **Preview combined table**. The tool applies the same area and dividers to each consecutive page.

For example, if pages 2 to 5 all start with `Date`, `Description` and `Amount`, the result keeps one heading and skips three repeated rows. **Skip matching first rows** only affects the first row of each later page when every cell matches. Turn it off for a table without a header. Duplicate transactions elsewhere stay in the table.

Review page boundaries in the preview. Copy and download include the full combined table, without the page labels. If the columns shift, the heading spans several rows or a record continues on the next page, check those rows manually. You can export different layouts separately. A page without selectable text in the chosen area stops the operation and shows the page number.

## Which PDFs work best

The tool reads selectable text in the area you choose and groups it into rows and columns. Tables with visible grid lines or consistently aligned text work best. If the PDF is a scan, make its text selectable with PDF OCR first. Review totals and identifiers in the preview before you use them in a spreadsheet.

You can select another table and export it separately without reopening the PDF. The PDF and extracted data are processed in your browser.

Excel keeps identifiers with leading zeros as text. CSV adds a leading apostrophe to formula-like text so spreadsheet apps can open it as data.
