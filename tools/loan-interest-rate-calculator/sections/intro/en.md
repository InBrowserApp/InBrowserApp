## How to find a loan rate from a monthly payment

A dealer may quote a monthly payment without showing the interest rate. Enter the amount financed after any down payment, the portion of each payment that covers principal and interest, and the number of payments. For a four-year loan, enter 48 months.

For example, borrowing 8,000 and paying 200 a month for 48 months means repaying 9,600, including 1,600 in interest. The estimated monthly rate is 0.7701%, the nominal annual rate is 9.2418% and the effective annual rate is 9.6435%. Dividing the total interest by the original loan and then by four gives only 5% because it ignores the declining balance.

## How the calculator works

The calculator finds the monthly rate `r` that makes the present value of all payments equal to the amount borrowed. For a payment `M` and `n` months, the equation is `P = M × (1 − (1 + r)^(-n)) / r`, where `P` is the loan amount. When payments add up to exactly the principal, the rate is zero.

The nominal annual rate is `12 × r`. The effective annual rate is `(1 + r)^12 − 1`, which includes monthly compounding. For the example above, the spreadsheet formula `=RATE(48,-200,8000)` returns the monthly rate.

## Why might the lender show a different rate?

This estimate assumes a fixed rate and equal monthly payments starting one month after borrowing. Rounding a payment to the nearest cent can shift the result slightly. A larger final payment, an upfront installment or a payment holiday changes the calculation. If the payments total less than the amount borrowed, no nonnegative rate fits this schedule.

A disclosed annual percentage rate (APR) may include additional borrowing costs under local rules. Use the [loan comparison calculator](../loan-comparison-calculator/) to compare upfront fees or the [loan amortization calculator](../loan-amortization-calculator/) to see how the balance falls each month.
