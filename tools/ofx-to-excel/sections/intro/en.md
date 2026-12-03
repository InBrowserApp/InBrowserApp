## How to convert OFX or QFX to Excel

Download an OFX or Quicken QFX statement from your bank or credit card provider, then open it here. Use the preview to check transaction dates, descriptions, signed amounts, and currencies. Choose **Download Excel** for a filterable .xlsx workbook or **Download CSV** for a UTF-8 text file you can import into an accounting app.

The converter reads OFX 1.x and 2.x, including QFX files that use the same statement format. It reads posted bank and credit card transactions and keeps the input order. When a file contains statements from more than one account, the account, bank, and branch columns help keep the transactions distinct.

## What the spreadsheet contains

Each transaction gets one row. The export includes the date posted by the bank, description, amount, currency, account, bank and branch IDs, account and transaction types, memo, and transaction ID when available. Amounts retain their original signs and the tool does not convert currencies. A statement balance is not a running balance and is not included in the transaction table.

In the Excel workbook, you can filter through the header row, sort dates, and sum amounts. Keep account and transaction IDs as text if you import the CSV into Excel so leading zeroes are preserved. Check any rows with a missing date or amount against the original statement before reconciling.

## Keep bank statements local

The converter reads your file in your browser. It does not connect to your bank or upload the statement. You can use the sample statement to check the output format first. For the reverse workflow, use the related CSV to OFX or Excel to OFX converter.
