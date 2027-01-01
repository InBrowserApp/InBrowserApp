## How to calculate time-weighted return

Time-weighted return (TWR or TWRR) measures portfolio performance across deposits and withdrawals. Split the investment period at each external cash flow. For each interval, divide the value just before the cash flow by the starting value. Multiply these growth factors and subtract 1. This method is called geometric linking.

Enter the opening balance separately. Paste two columns in chronological order without a header or thousands separators. The first column is the portfolio value **immediately before** money moves. The second is the amount added or removed. A deposit increases the starting value for the next interval. A withdrawal reduces it. Include your final valuation with a cash flow of 0 if no money moves at the end.

## Example with a deposit and a withdrawal

Start with **1,000** in one currency and enter these rows.

```text
1100 900
1900 -400
1650 0
```

- The portfolio rises to 1,100, a return of 10%. A deposit of 900 brings the balance to 2,000.
- It falls to 1,900, a return of −5%. Withdrawing 400 leaves 1,500.
- The final value is 1,650, a return of 10% for the last interval.

The cumulative return is `1.10 × 0.95 × 1.10 − 1 = 14.95%`. The investment gain in currency units is `1650 − 1000 − (900 − 400) = 150`. The calculator links the factors before rounding.

## Which return should I compare?

Compare TWR with a benchmark over the same dates and on a consistent fee and dividend basis. Reinvested dividends and trades within the account are internal. Record a distribution paid out of the account as a withdrawal, including it in the valuation immediately before payment.

This result covers the whole period. It is not annualized. If you only have cash flow dates and amounts plus an ending value, use the [XIRR calculator](/tools/xirr-calculator/) for an annualized money-weighted return. Monthly statements alone cannot give exact TWR when money moves between valuations. With no external flows, the [CAGR calculator](/tools/cagr-calculator/) can annualize growth between two values.
