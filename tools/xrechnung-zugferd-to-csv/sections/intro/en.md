## Convert XRechnung and ZUGFeRD invoices to one CSV

Select or drop your invoice files together. The preview shows one row per readable invoice. Choose **Download CSV** to save the full batch, even if the preview shows only the first few rows. Open the UTF-8 CSV in Excel, LibreOffice Calc, or Google Sheets. If Excel puts everything into one column, import the file as UTF-8 with a comma separator. Import the invoice number column as text to preserve leading zeros.

## Which files can you use?

XRechnung uses UBL or CII XML. For ZUGFeRD 2.x and Factur-X, choose the PDF with embedded invoice XML or the extracted invoice XML. For an ordinary or scanned PDF, ask for the structured invoice from the sender. Files skipped during conversion appear with their names and reasons. You can still download the invoices that were read successfully.

## Read amounts and credit notes in the export

The CSV includes the source filename, invoice number, invoice date, supplier, document type, currency, net total, VAT, gross total, and amount due. Each amount comes from its corresponding invoice field. Missing amounts stay blank, and the amount due may differ from the gross total because of prepayments or rounding. The export preserves the currency and declared signs, including for credit notes. Filter by currency before adding amounts, and use the document type when reconciling credit notes.

Files are processed in your browser. Keep the original invoices for your records. Use [E-Invoice Viewer](/tools/e-invoice-viewer/) to inspect line items and payment details in an individual invoice.
