## Make a box plot from a list of numbers

Paste a spreadsheet column or type numbers separated by spaces, semicolons or line breaks. Use the decimal separator for the page language and omit thousands separators. The chart updates as you edit. Download the SVG to keep the plot sharp when resizing it, or copy the statistics for a report.

For example, try `1 2 3 4 5 6 7 8 20`. The minimum is 1, the first quartile is 3, the median is 5, the third quartile is 7 and the maximum is 20. These five values form the five-number summary.

## Read the box, whiskers and outliers

The box spans the middle half of the sorted data, from Q1 to Q3. Its width is the interquartile range, `IQR = Q3 − Q1`. The median divides the ordered sample in half. If the quartiles coincide, the box collapses to a line.

The whiskers end at the smallest and largest observations within the limits `Q1 − 1.5 × IQR` and `Q3 + 1.5 × IQR`, including the limits themselves. In the example, the IQR is 4 and the limits are −3 and 13. The whiskers end at 1 and 8. The value 20 is an outlier, even though it is still the maximum.

Repeated outliers at the same value share a marker and count separately. An outlier may be a genuine observation. Check the source before removing it.

## Why quartiles can differ

The calculator sorts the data and uses linear interpolation at the zero-based position `(n − 1) × p`, with `p` equal to 0.25, 0.5 or 0.75. For `1 2 3 4`, Q1 is 1.75. This matches Excel’s QUARTILE.INC method. Taking the medians of the lower and upper halves can give different results, especially for small samples.
