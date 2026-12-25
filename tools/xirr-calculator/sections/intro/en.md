## Calculate XIRR from investment dates

XIRR measures your annualized, money-weighted return when money enters or leaves an investment on different dates. A contribution made in July has less time to earn a return than one made in January.

Paste two columns from a spreadsheet without the header. Put the date first, then the amount in a single currency. Use a minus sign for purchases and fees. Enter withdrawals and distributions as positive amounts. For an investment you still hold, add its market value as a positive amount on the valuation date. Leave out reinvested dividends that never left the account.

## Example with an extra contribution

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

You invested 1,500 and ended with 1,650. The gain of 150 is 10% of the amount invested. XIRR is about **12.0487%** because the second contribution was invested for only 184 days. To check in Excel or Google Sheets with dates in A1:A3 and amounts in B1:B3, use `=XIRR(B1:B3,A1:A3)`.

## How the dates affect the result

XIRR finds the annual rate `r` that makes the sum of `amount / (1 + r)^(days / 365)` equal to zero. Days are measured from the first cash flow. Leap days count, and the denominator stays 365. A short holding period can produce a very large annualized rate.

Rows are sorted by date. The totals include individual payments, while the rate and elapsed days use nonzero daily balances. This calculator accepts net investments followed by net receipts. Alternating signs may produce several rates or no solution.

For equal payment intervals use the [IRR Calculator](/tools/irr-calculator/). If you only have a starting and ending value, try the [CAGR Calculator](/tools/cagr-calculator/). All calculations stay in your browser.
