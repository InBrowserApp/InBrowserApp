## Convert a bank statement to QIF

Open a CSV or TSV export for one account and one currency. If the bank puts a title above the table, select the row containing the column names. Match the date, payee and amount. For separate debit and credit columns, map withdrawals to money out and deposits to money in.

Check the totals against your statement. A purchase should be negative and a deposit positive. If your bank uses positive amounts for card purchases, reverse the signs of the single amount column. For a value like `1,234`, select the decimal separator explicitly and check whether the preview shows 1234 or 1.234.

## Choose the input and output dates separately

In a day-first CSV, `03/04/2026` means 3 April. Choose month-first QIF output and the date becomes `D04/03/2026`. Select the same date order in the receiving app. Check the first record before importing the full file.

For a payment of 48.25, `T-48.25` gives the signed amount. The `P`, `M` and `L` lines hold the payee, memo and category. Each transaction ends with `^`. Line breaks inside fields become spaces. A colon can separate a category and subcategory, as in `Food:Groceries`.

## What can I import?

The download is a UTF-8 Quicken Interchange Format file for a bank, credit card or cash account. Choose the matching destination account and currency in your software. Support varies by app and version. Check for duplicates before importing the same dates twice.

Use up to 50,000 data rows and 8 MiB. Each row represents one transaction. Investment trades, transfers between accounts and split categories are outside the scope of this converter. To fix rows, use the [CSV editor](/tools/csv-editor/). For an app that needs account details and a currency code, try [CSV to OFX](/tools/csv-to-ofx-converter/). To inspect an existing QIF, use [QIF to CSV](/tools/qif-to-csv-converter/).
