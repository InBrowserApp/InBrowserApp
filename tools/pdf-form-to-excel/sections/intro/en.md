## How to combine PDF form responses in Excel

Choose the completed PDF forms you received. Once the workbook preview appears, check the source file names and field values, then select **Download Excel (.xlsx)**. The workbook contains one row per readable PDF and a column for each form field. A PDF with no supported fields is listed with a reason so you can find the original and check it.

For example, if 40 vendors return the same onboarding form, you can review their contact names, vendor IDs, and checkbox responses in one Excel sheet. Text such as `00124` keeps its leading zeros. Checkboxes become Excel Boolean values, and multiple choices from the same list appear on separate lines within one cell.

## Which PDFs can you use?

Use interactive PDF forms with fields you can click or type into, also known as AcroForms. The tool reads text fields, checkboxes, radio buttons, drop-down menus, and list boxes. Unanswered or missing fields leave the corresponding cell blank. Check the file list for PDFs skipped because they could not be read or use XFA forms.

If someone printed or flattened their completed form, the field values are part of the page itself. Get a saved interactive copy to include it in a batch. If you need the rows and columns of a table printed on a PDF page, use [Extract PDF Tables](/tools/extract-pdf-tables/). Your forms are processed in your browser.

## How are fields matched across files?

The workbook uses the PDF's exact internal field names, which can differ from the labels printed beside the fields. If two copies use the same field name, their responses appear in the same column. Different names appear in separate columns. Use copies of the same template for the clearest results, and check the preview if someone returned a different revision.
