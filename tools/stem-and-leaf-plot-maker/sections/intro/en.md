## How do I read a stem-and-leaf plot?

In the example, the stem `3` with leaves `1 2 2 7` represents the scores 31, 32, 32 and 37. Each leaf stands for one observation. Count both copies of 32 when finding the median. The two middle scores in the full sample are 32 and 37, so the median is 34.5.

Check the leaf unit before reading a new plot. With a unit of 0.1, `3 | 2` means 3.2. Both samples use the same unit, chosen to keep every digit needed to recover the values. Trailing decimal zeros do not change the unit. The sign belongs to the whole number, so `−0 | 4` means −0.4 at this scale.

## When should I split the stems?

Split a long row into leaves from 0 to 4 and leaves from 5 to 9. Read the leaves from the stem outwards. For negative values, the larger digits come first because −19 is smaller than −12. An empty row means that no observation fell in that range. For a broad overview of data with many gaps, try a [histogram](../histogram-maker/).

## How can I compare two samples?

Paste the second class’s scores into sample B. Read B to the left and A to the right of the shared stems. For example, with a leaf unit of 1, `8 2 | 3 | 1 7` shows 32 and 38 in B and 31 and 37 in A. Check the sample sizes before comparing row lengths. A larger class may have more scores in every row.

Copy the plot into a worksheet or download it as text. Use a monospaced font and turn off line wrapping to keep the stems aligned.
