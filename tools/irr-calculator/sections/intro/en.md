## Calculate the internal rate of return

Enter the initial investment as a positive amount. The calculator treats it as an outflow at time zero. Paste the subsequent net cash flows in order, one amount per line, using the same currency. Use a minus sign for an additional outlay and enter `0` for a period with no payment. Deleting a zero moves later payments earlier and changes the return.

Each line represents the end of an equal period. Yearly payments give an annual IRR. Monthly payments give a monthly IRR. To annualize a monthly rate, use `(1 + r)^12 − 1`, where r is the monthly rate as a decimal. For irregular dates, use a spreadsheet’s XIRR function.

## IRR formula and example

IRR is the discount rate that makes net present value zero. For an investment of 1,000 followed by annual receipts of 300, 400 and 528, the annual IRR is **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

The receipts total 1,228, giving an undiscounted gain of 228. In Excel, put `-1000`, `300`, `400` and `528` in cells A1 through A4 and use `=IRR(A1:A4)`. A negative result is possible. Investing 1,000 and receiving only 900 one year later gives −10%.

## When is there a unique IRR?

This calculator accepts a single change of sign, from outflows to inflows, ignoring zeros. Further changes can give more than one IRR. For example, the cash flows `-100, 230, -132` have two rates, 10% and 20%. Use the [NPV Calculator](/tools/npv-calculator/) to compare projects at a chosen discount rate, especially when their sizes differ.

If you only have starting and ending values with no intermediate payments, try the [CAGR Calculator](/tools/cagr-calculator/).
