## How to interpolate between two points

Enter two pairs of numbers or paste two spreadsheet columns without headings. Put X first and Y second. Enter the X value you need. The calculator sorts the points by X for the calculation and uses the two neighbors around your target.

For example, a sensor reads 24 at 10 seconds and 42 at 20 seconds. At 15 seconds, halfway between the readings, the estimate is 33. Each interval can have a different slope.

## Linear interpolation formula

`y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)`

The fraction `(x − x₁) / (x₂ − x₁)` tells you how far along the interval you are. Multiply it by the change in Y and add the starting Y. Each X must be unique. If X matches a row, the calculator returns its Y directly.

## When to use extrapolation

Outside the table, the calculator extends the first or last segment. Treat this as an estimate. A sensor can reach its limit or a trend can change beyond the measured range.

For the rate of change between two points, use the [slope calculator](/tools/slope-calculator/). To fit a single trend line to noisy measurements, use [linear regression](/tools/linear-regression-calculator/).
