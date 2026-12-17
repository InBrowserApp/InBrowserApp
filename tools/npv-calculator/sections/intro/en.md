## Calculate net present value

Enter the amount you pay today as a positive initial investment. Use zero if there is no upfront cost. Paste the net cash flows in order, one per line. Each amount is received or paid at the end of an equally spaced period. Enter costs with a minus sign and keep a line with `0` for any period with no cash flow. Use one currency throughout.

The discount rate must match the period. Use an annual rate for yearly cash flows or a monthly rate for monthly cash flows. For example, enter `10` for 10% per year when each line represents one year.

## NPV formula and example

Divide each future cash flow by `(1 + r)^t`, where `r` is the discount rate as a decimal and `t` is the period number. Add the present values and subtract the initial investment. Period 0 is not discounted. The calculator rounds each displayed amount to two decimal places and uses unrounded values for the total.

Suppose equipment costs 10,000 today and generates 3,000, 4,200 and 6,800 over the next three years. At 10%, those payments are worth 11,307.29 today. Subtracting the purchase price gives an NPV of **1,307.29**. In Excel, the equivalent formula is `=NPV(10%,3000,4200,6800)-10000`. Keep the upfront cost outside the NPV function.

## How to interpret the result

A positive NPV means the projected cash flows are worth more today than the upfront cost at the chosen rate. A negative NPV means they fall short. Try a higher rate or lower projected receipts to see how sensitive the result is to your assumptions.

For irregular payment dates, use a spreadsheet’s XNPV function. To estimate how a balance grows with regular contributions, use the [Compound Interest Calculator](/tools/compound-interest-calculator/).
