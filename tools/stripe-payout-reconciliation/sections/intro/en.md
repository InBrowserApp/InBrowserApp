## Compare Stripe payouts with bank credits

In Stripe, open **Payout reconciliation** and download the **Itemized** CSV for automatic payouts. Include the payout ID and date, balance transaction ID, reporting category, currency, gross, fee, and net. Include the payout reference token or trace ID when available. Export the bank statement for the same account and a date range that covers those payouts.

Open the two CSVs, then map the bank date, amount, and currency columns if needed. Choose a statement currency when the file has no currency column. Amounts are in major units, such as `1234.56` USD, and the bank amount should be positive for money received. You can map a bank reference or description column to help match payouts. Both files stay in your browser.

Add column names to the first row of the bank CSV. Use a decimal point for amounts in the Stripe export.

## Check matches, fees, and refunds by payout

The tool groups Stripe rows by payout ID, sums the net, and shows fee and refund activity in that currency. It matches a unique payout ID, reference token, or trace ID first. A reference match with a different amount or currency stays in the report for review. Without a reference, a unique credit with the same amount and currency within three days of the Stripe payout date is a suggested match.

If several credits or payouts could match, check the bank statement before choosing a match. The Stripe payout date is a reporting date, so the bank may record the credit on another day. If you include other deposits in the bank file, they can appear as unmatched bank credits.

## Export differences for follow-up

Choose **Export differences** to keep suggested matches, amount or currency differences, and unmatched rows in a CSV. Use the payout ID and bank row number to find each item in the original files. For export fields and automatic payout timing, see the [Stripe payout reconciliation report](https://docs.stripe.com/reports/payout-reconciliation).

The difference is the bank credit minus the Stripe net, calculated only when both amounts use the same currency.
