## Turn an Excel list into phone contacts

Open an XLSX or XLS workbook and choose a worksheet. Use one row per person. The converter reads nonempty rows on the selected visible sheet, including filtered or hidden rows. Remove rows you want to exclude before opening the file. Processing stays in your browser.

If the first row contains labels, make sure the header option is on. Check the suggested columns and match any custom headings. The column letters distinguish repeated labels. For a list without headings, turn the option off to include the first contact.

## Check the names and phone numbers

For example, match a column called `Client` to the full name and `Mobile` to the phone number. A row with `Alex Rivera` and `+1 202 555 0142` becomes one contact. If the full name is blank, the converter uses the first and last names together, then falls back to the company, phone or email in that order. Rows without an identifier are counted as skipped.

Store phone numbers as text to keep country codes and leading zeros. The converter can retain zeros from a saved display format but cannot recover digits that Excel has already removed or rounded. Recalculate formulas and save the workbook before conversion.

## Import the VCF file

Download one UTF-8 vCard 3.0 file for the selected sheet. Open the VCF in your contacts app or select it under Import in Google Contacts. This converter exports one phone number and one email address per contact. Importing the same list twice may create duplicates.

For a CSV list, use the [vCard and CSV converter](../vcard-csv-converter/). To separate the cards into individual files, use the [VCF splitter](../vcf-splitter/).
