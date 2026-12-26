## How do I make a Sankey diagram from a spreadsheet?

Copy three columns without the header row. Put the source first, the destination second and the amount last. Paste directly from Excel or Google Sheets. Use the same unit throughout, such as dollars per month or kilowatt-hours per year.

You can also type `Salary [3200] Budget` to send 3,200 from Salary to Budget. Reuse exactly the same name to join flows at a node. Names are case-sensitive. Repeated flows between the same two nodes are added together.

## What does the width of a flow mean?

The wider the band, the larger the amount. In the example, salary and side work bring in **4,000**. Housing takes 1,600 and savings take 800, so the band for housing is twice as wide. The other 1,600 covers living costs and travel.

The table subtracts outflow from inflow. A positive difference at an intermediate node means some of the incoming amount has no destination. For example, removing travel leaves **500** in the budget. Check for a missing row or add a destination for the unallocated amount. A source with only outflows and a destination with only inflows are normal.

## Why does the diagram report a loop?

This diagram follows flows from left to right. A path that returns to an earlier node creates a loop. If the same account appears at different times, give each stage a distinct name, such as January balance and February balance.

Check the amounts before exporting. Download a PNG for slides or an SVG for a report that needs to print at different sizes. Both files include the whole diagram at any preview zoom level.
