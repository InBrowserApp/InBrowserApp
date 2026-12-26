## How do I calculate OEE for a shift?

Overall equipment effectiveness (OEE) measures how much of the planned production time went into making good units at the ideal speed. Use one machine or line and one product with a consistent ideal cycle time.

Start with the [shift duration](../work-hours-calculator/). Remove breaks when production was never planned. Count stops during the remaining window, including breakdowns and changeovers. Enter the fastest sustainable cycle in seconds per unit. If a 60-second cycle makes two units, enter **30 seconds per unit**.

## What do availability, performance and quality mean?

- **Availability** divides run time by planned production time. Subtract stop time from planned time to get run time.
- **Performance** divides the ideal time for all units by actual run time. Use the same time unit for both. A result above 100% suggests a timing or count error.
- **Quality** divides first-pass good units by total units. Count each unit once, including rejects and units that needed rework.

Multiply the three ratios before rounding to get OEE. You can also divide the ideal time for good units by planned production time. This gives zero when no units were produced, even though the quality ratio is undefined.

## Where did the planned minutes go?

With **450 minutes** planned and 30 minutes stopped, the machine ran for 420 minutes. At 30 seconds each, 720 units would take 360 minutes at ideal speed. The difference of 60 minutes is speed loss. The 36 rejected units account for another 18 minutes at ideal speed.

That leaves 684 good units and **342 fully productive minutes**, or **76% OEE**. The 30, 60 and 18 lost minutes add up to 108 minutes. These are equivalent losses within the planned window. Any later repair time is separate. For several shifts, sum productive and planned minutes before dividing, or use a [weighted average](../weighted-average-calculator/) with planned minutes as weights.
