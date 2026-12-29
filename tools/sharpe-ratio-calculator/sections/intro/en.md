## How to calculate the Sharpe ratio

The Sharpe ratio compares the return above a risk-free benchmark with the volatility of that excess return. It has no units. Use returns and a benchmark in the same currency over the same period.

Choose **Annual figures** when you know the arithmetic annual return and annual standard deviation. With a constant risk-free rate, subtracting it does not change volatility. A 12% return, 3% risk-free rate and 15% volatility give **(12 − 3) ÷ 15 = 0.60**. If the return falls below the benchmark, the ratio is negative. At zero volatility it is undefined.

## Calculate from monthly returns

Paste consecutive monthly percentage returns, one per line. Include dividends and fees consistently. Enter 0 for a flat month. Blank lines are ignored, so check the month count for gaps. Use an effective annual risk-free rate. For an annual rate r written as a decimal, the equivalent monthly rate is `(1 + r)^(1/12) − 1`.

The calculator subtracts that monthly rate from the arithmetic mean and divides by the sample standard deviation (using n − 1). Multiplying by √12 estimates an annual ratio when monthly returns are independent and their distribution is stable.

For example, monthly returns of 1%, −1% and 3% have a mean of 1% and a sample standard deviation of 2%. With a zero benchmark, the annualized ratio is **1.73**. Three months illustrate the math but give a very uncertain estimate.

## Comparing two investments

Use the same time span, frequency and benchmark. Volatility counts both upward and downward moves. When excess returns are negative, higher volatility alone can move the ratio closer to zero. A higher value does not guarantee a better outcome.

Use the [CAGR calculator](../cagr-calculator/) for compounded growth between two values. CAGR cannot tell you how much returns fluctuated along the way. To adjust portfolio weights, use the [portfolio rebalancing calculator](../portfolio-rebalancing-calculator/).
