## How to calculate takt time

Takt time is the average interval between finished units needed to meet customer demand. Enter the full shift length, the minutes when the line is scheduled to stop and the number of good units customers need from that shift. The calculation updates as you type.

Subtract planned stops from the scheduled time. Divide that net time by demand to get the target interval. With time in seconds, the formula is `takt = (shift − breaks) / demand`. If you already entered net production time, leave breaks blank. Count a lunch break only if production stops during lunch.

## Example for an eight-hour shift

After 30 minutes of breaks, an eight-hour shift has 450 production minutes, or 27000 seconds. For an order of 600 units, the line needs to finish one good unit every **45 seconds**. That is **80 units per production hour**. If two shifts share the order equally, use 300 units with the time for one shift.

## Takt time vs. cycle time

Takt time sets the target pace. Actual cycle time measures the average interval between good units leaving the line. For a batch process, divide the time between batches by the number of good units per batch. Use the combined output of parallel stations when the demand covers all of them.

At 50 seconds per unit, the same shift can finish **540 units**. The remaining 60 units require **50 more minutes** at that pace. Capacity rounds down to complete units. Even if the whole-unit count matches the order, a little time may remain before the next unit could be completed.

Use a representative cycle time that accounts for typical losses during production. Avoid counting the same stop in both breaks and cycle time. To investigate a shortfall, use the [OEE calculator](../oee-calculator/) to separate downtime, speed and quality losses. For shifts that cross midnight, check the duration with the [work hours calculator](../work-hours-calculator/).
