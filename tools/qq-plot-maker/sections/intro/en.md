## How do I read a normal Q-Q plot?

Paste a column of measurements or model residuals into sample A. The vertical axis shows the sorted observations. The horizontal axis shows the corresponding quantiles of a standard normal distribution. If the points lie close to a straight line, the sample is broadly consistent with a normal shape.

In the example, the middle value 6 pairs with a normal quantile of 0. The largest observation, 15, sits above the reference line. That point is larger than the central spread would suggest. Check the original record and look for a pattern across nearby points before treating an observation as unusual. A Q-Q plot alone cannot establish normality.

## How are the normal quantiles and reference line calculated?

For rank i among n sorted values, the plotting probability is `(i − a) / (n + 1 − 2a)`. As in R’s `ppoints`, a is 3/8 for up to 10 observations and 1/2 for larger samples. The inverse standard normal distribution function converts each probability to a horizontal coordinate. Other plotting conventions can give slightly different tail positions.

The line connects the first and third sample quartiles to their theoretical counterparts. In the example, these sample quartiles are 4 and 8. They use linear interpolation between adjacent ranks. Repeated values remain in the sample and can form horizontal steps. When both quartiles are equal, the plot omits the line.

## How do I compare two samples of different sizes?

Use the same units for both samples. The plot places A on the horizontal axis and B on the vertical axis. Each list is sorted separately. For equal lengths, the smallest values pair up, then the next smallest, and so on. With different lengths, the shorter list sets the number of pairs. The longer list is interpolated linearly from its minimum at 0% to its maximum at 100% using all the intermediate ranks.

In the example, the second of six pairs is at 20%. Sample A gives 3.6 and B gives 4. The point sits above `y = x` because B is larger there. A roughly parallel shift suggests a difference in location. A change in slope suggests a difference in spread. The CSV includes all pairs, even when several points overlap.
