## What does the Sharpe ratio measure?

The Sharpe ratio tells you how much return an investment earned above a risk-free alternative per unit of volatility. Compare funds using the same dates, currency and risk-free benchmark. A higher ratio means more excess return per unit of risk when both ratios are positive.

## Calculate it from annual figures

Subtract the annual risk-free rate from the arithmetic mean annual return and divide by the annual standard deviation of returns. For a fund averaging 12% with 15% volatility and a 3% risk-free rate, the ratio is `(12 − 3) / 15 = 0.60`. The result has no units. The [compound annual growth rate](../cagr-calculator/) measures compounded growth and can differ from the arithmetic mean.

## Calculate it from monthly returns

Paste a single column of consecutive monthly percentage returns, including losses and months with zero return. Use total returns with distributions reinvested, not prices or account balances. Blank lines are ignored, so check for missing months. All calculations run in your browser.

The calculator converts a constant effective annual risk-free rate to its monthly equivalent by taking the twelfth root of one plus the rate as a decimal, then subtracting one. It subtracts this monthly rate from the average monthly return, divides by the sample standard deviation (using `n − 1`), and multiplies by `√12` to annualize.

For monthly returns of 3%, −1% and 1% with a zero risk-free rate, the mean is 1% and the sample standard deviation is 2%. The annualized ratio is about 1.732. Three months illustrate the math but give a very uncertain estimate. The square-root scaling assumes uncorrelated monthly returns with stable variance.

## Can the Sharpe ratio be negative?

Yes. A negative ratio means the investment earned less than the risk-free benchmark. With the same negative excess return, more volatility moves the ratio closer to zero, so compare the underlying returns and risks separately. With zero volatility the ratio is undefined. To measure your own return with deposits and withdrawals on different dates, use the [XIRR calculator](../xirr-calculator/).
