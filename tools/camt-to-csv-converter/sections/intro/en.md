## How do I open a CAMT.053 statement in Excel?

Choose the **CAMT.053 XML** statement from your bank or try the sample. Check the account, dates and amounts in the preview, then download the CSV. In Excel, import it as UTF-8 with a comma delimiter. Set account and reference columns to **Text** to keep leading zeros. If your spreadsheet uses decimal commas, choose a locale that reads decimal points when importing amounts.

## Which transactions appear in the CSV?

Each bank entry (`Ntry`) becomes one row. A credit of EUR 1250.00 appears as **1250.00** and a debit of EUR 48.75 appears as **-48.75**. Currency has its own column. Filter by account, currency and entry status before adding amounts. Opening and closing balances are excluded.

A batch payment can contain several transaction details under one entry. The converter keeps the bank’s total once and combines available names and payment details in the same row. The booking date records when the bank posted the entry. The value date is used for interest calculations.

## Which files can I use?

Use an uncompressed UTF-8 ISO 20022 bank statement with a `BkToCstmrStmt` message. CAMT.052 reports, CAMT.054 notifications and payment instructions are different messages. The CSV is a summary. Keep the XML for reconciliation and bank-specific details.

For other bank exports, try [OFX to Excel](../ofx-to-excel/) or [QIF to CSV](../qif-to-csv-converter/).
