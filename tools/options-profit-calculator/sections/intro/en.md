## How to calculate options profit at expiration

Choose a call or put and whether you bought it or sold it to open a position. Enter the strike price, premium per share and a possible stock price at expiration in the same currency. Check the contract size with your broker. A standard US equity option usually covers 100 shares. Use this calculator only when the number of shares delivered per contract also equals the multipliers for the strike price and premium. It excludes nonstandard adjusted contracts.

For example, buy one call with a strike of 100 and a premium of 4 per share. With 100 shares per contract you pay **400**. If the stock ends at 110, the call is worth 10 per share. After the premium, your profit is **600**. At 102, the call still has value but you lose **200**. The break-even stock price is **104**.

## Call and put payoff formulas

Let `S` be the stock price at expiration, `K` the strike and `P` the premium per share. Multiply the per-share result by the number of contracts and the shares per contract.

- **Long call** profit per share is `max(S − K, 0) − P`. Break-even is `K + P`.
- **Long put** profit per share is `max(K − S, 0) − P`. Break-even is `K − P`. If the premium exceeds the strike, no nonnegative stock price breaks even.
- **Short positions** reverse the sign of the buyer’s profit. The seller receives the premium and takes on the obligation to deliver or buy shares if assigned.

## What limits the gain or loss?

A buyer can lose the full premium. A stock can fall to zero, which limits a put buyer’s gain and a put seller’s loss. A stock has no fixed upper price, so an uncovered call seller faces unlimited potential loss. The chart shows a finite range of stock prices.

The calculation assumes one option position held to expiration. It excludes financing, trading costs, taxes and any offsetting shares. Before expiration, time remaining and volatility also affect the option price. For a separate share position, use the [Stock Profit Calculator](../stock-profit-calculator/). To express a gain relative to the amount invested, try the [ROI Calculator](../roi-calculator/).
