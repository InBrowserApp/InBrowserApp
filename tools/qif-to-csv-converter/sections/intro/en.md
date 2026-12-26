## How to open a QIF file in Excel

Choose a Quicken Interchange Format file or try the example. Check the dates, payees and amounts, then download the CSV. The conversion runs in your browser. No bank login is needed.

In Excel, import the file using **Data → From Text/CSV**. Select UTF-8 and a comma separator. Import dates as text if the order is unclear. For instance, `03/04/2025` could mean March 4 or April 3. For amounts, use the decimal and thousands separators from the source account. A spreadsheet can change these values if you open the CSV directly.

## What happens to split transactions?

A QIF record ends with `^`. The D line contains the date, P the payee and T the total amount. For a purchase of **−45.00** split into groceries of −30.00 and household supplies of −15.00, the CSV has one row with −45.00 in the amount column. The split details cell keeps the category, memo and amount lines together. Summing the amount column counts the purchase once.

## Supported accounts and limits

Use bank, cash, credit card, asset or liability exports. The converter reads account names when present and skips lists such as categories. Export investment activity separately. This is a transaction table, not a backup of every Quicken setting. Keep the original file.

Files can contain up to 50,000 transactions and 8 MiB. Use UTF-8 with or without a byte order mark, or UTF-16 with a byte order mark. If UTF-8 decoding fails, check the Windows-1252 preview carefully. Text that resembles a spreadsheet formula may receive a leading apostrophe. For other statement formats, use [OFX or QFX to Excel](../ofx-to-excel/). To adjust columns before importing, open the CSV in the [CSV editor](../csv-editor/).
