## Compare target and measured Lab colors

Use this batch Delta E 2000 calculator to check color measurements for print proofs, packaging samples, or production runs. Open a CSV or paste rows from a spreadsheet. Each row pairs a target with one measured sample. Both sets of CIELAB values should come from the same measurement conditions, including the illuminant and observer.

Select **Try example** to see the format. The required columns are `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a`, and `measured_b`. Put an optional name or identifier in `sample`. Columns can appear in any order.

## Review samples against your tolerance

CIEDE2000 combines changes in lightness, chroma, and hue into one color difference value, written ΔE00. A value of zero means that the supplied Lab coordinates match. Use the tolerance agreed for your job. For example, the blue pair in the sample measures ΔE00 2.0425. It needs review with a tolerance of 2 and falls within a tolerance of 2.1. The check uses the full-precision result. Samples equal to the tolerance are within it.

Use **Show rows to review** to find above-tolerance samples and rows with values to correct. A row with missing or unreadable Lab coordinates has no calculated color difference.

## Download a color difference report

The results CSV includes every sample, both sets of Lab values, the tolerance, the ΔE00 result, and its status. A filter changes the rows shown on screen. The downloaded CSV always includes the full batch, so you can share it with a supplier or keep it with the measurement records. Processing happens in your browser.

[Sharma, Wu, and Dalal implementation notes and test data](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
