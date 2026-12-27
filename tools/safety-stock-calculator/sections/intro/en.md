## How much safety stock should you keep?

Safety stock is extra inventory for a single item in case demand rises or delivery takes longer than expected. Use the same units throughout and measure demand and lead time on the same basis, such as calendar days. Include days with zero demand. Sales during stockouts can understate actual demand.

## Maximum and average method

Subtract expected demand during lead time from the amount needed if peak daily demand lasted throughout the longest delivery.

`Safety stock = maximum daily demand × maximum lead time − average daily demand × average lead time`

For example, a store sells 40 units per day on average, with a peak of 60. Deliveries take 9 days on average and up to 12 days. The reserve is `60 × 12 − 40 × 9 = 360` units. Adding 360 units of expected demand gives a reorder point of 720. This method can overestimate the buffer if the peaks rarely coincide. It does not guarantee a service level.

## Safety stock by service level

A 95% cycle service level aims for about 95 out of 100 replenishment cycles without a stockout. The fill rate instead measures the share of units supplied immediately. The calculator uses a one-sided normal approximation.

`Safety stock = z × √(L × σD² + D² × σL²)`

Here `D` is mean daily demand and `L` is mean lead time in days. Use the [standard deviation calculator](../standard-deviation-percentile-calculator/) on daily demand for `σD` and on delivery times for `σL`. With a fixed 9-day lead time, daily demand standard deviation of 8 and a 95% target, the reserve is about `1.645 × 8 × √9`, rounded up to 40 units.

This model assumes independent daily demand with stable averages and a lead time independent of demand. Check the result against actual shortages, especially for seasonal or infrequently sold items. For continuous review, compare your inventory position with the [reorder point](../reorder-point-calculator/). To decide how much to order, use the [EOQ calculator](../eoq-calculator/).
