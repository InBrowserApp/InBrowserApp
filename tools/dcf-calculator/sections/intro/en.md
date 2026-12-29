## Which cash flow should I use for a DCF valuation?

Start with a representative year of free cash flow to the firm (FCFF). One common estimate is operating profit after tax plus depreciation and amortization, less capital spending and the increase in operating working capital. This cash flow belongs to both lenders and shareholders. Cash flow after interest or debt repayments needs adjustment before you discount it at the [weighted average cost of capital](../wacc-calculator/).

Use a single currency and scale. If cash flow and net debt are in millions, enter the share count in millions too. A company with more cash than debt has negative net debt.

## How the two stages fit together

Start with base-year FCFF. For each forecast year, multiply the previous year's FCFF by `1 + annual growth rate`. For example, a 5% decline gives a factor of 0.95. Discount each year-end cash flow by dividing it by `(1 + WACC)^year`. For later years, multiply the last forecast cash flow by `1 + g` and divide by `WACC − g`, where g is perpetual growth. This gives terminal value at the end of the forecast. Discount it back to today before adding it to the forecast present value.

For example, with annual FCFF of 100, zero growth and a 10% discount rate, the first five years are worth 379.08 today. The remaining years contribute 620.92. Enterprise value is 1,000. Subtract net debt of 200 and divide the remaining 800 by 40 shares to get **20 per share**.

## How sensitive is the estimate?

Keep the example unchanged except for perpetual growth. Raising it to 2% lifts the estimate to about **24.27 per share**. As growth approaches WACC, a small change can dominate the result. Test a range of assumptions. This simplified model omits adjustments such as preferred stock and minority interests. If cash flows vary in amount but occur at regular intervals, use the [NPV calculator](../npv-calculator/).
