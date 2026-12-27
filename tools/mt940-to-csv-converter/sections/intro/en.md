## Open an MT940 statement in Excel

Choose a plain text SWIFT MT940 bank statement, often saved as `.sta`, `.mt940` or `.txt`. Check the preview and download the CSV. Conversion runs in your browser. Use UTF-8 when available. If the tool detects a different encoding, it tries Windows-1252. Check names and accents against the original.

In Excel, import the CSV as UTF-8 with a comma delimiter. Set accounts, dates and references to **Text** to keep leading zeros. Amounts use a decimal point. Filter by account and currency before adding them up.

## How to read the transactions

Each `:61:` entry produces one row. A debit of `D12,50` becomes **-12.50** and a credit of `C25,00` becomes **25.00**. A reversed debit (`RD`) is positive and a reversed credit (`RC`) is negative. Opening and closing balances are excluded.

- `:25:` identifies the account. The opening balance supplies the statement currency.
- The value date stays in **YYMMDD** format. The optional entry date stays in **MMDD** format. The file does not specify a century.
- The CSV keeps the transaction code, references and any `:86:` details. Bank-specific codes in these details remain as text. A leading apostrophe can protect text that resembles a spreadsheet formula.

## Which files are supported?

Use complete statements with `:60F:` or `:60M:` opening balances and `:62F:` or `:62M:` closing balances. The limit is 8 MiB and 50,000 transactions. This converter does not reconcile balances or process MT942 intraday reports. Keep your original statement for verification.

For ISO 20022 XML statements use [CAMT.053 to CSV](/tools/camt-to-csv-converter/). To create a workbook, use [CSV to XLSX](/tools/csv-to-xlsx-converter/).
