## How do I make a violin plot from a spreadsheet?

Put each group in its own column. For example, compare delivery times for three routes, all measured in minutes. The rows do not have to represent matched observations. Leave cells empty for shorter samples and keep the separators. A zero counts as an observation.

Paste the columns and select the group names option if you included a header row. Use the decimal separator for this page’s language. For comma-separated CSV, choose Comma explicitly. Use tabs or semicolons between columns when numbers contain decimal commas.

## How do I read the shape?

Each side mirrors a smoothed estimate of the distribution. Wider sections indicate a higher concentration of values nearby. All groups share the same vertical scale. Each curve reaches the same maximum width, so check the count under each group before comparing sample sizes.

The white dot is the median. The dark bar runs from the first to the third quartile. The quartiles use linear interpolation between sorted observations, as in the [box plot maker](../box-plot-maker/). For the values 1, 2, 3 and 4, the median is 2.5 and the quartiles are 1.75 and 3.25.

## How much smoothing should I use?

The plot uses a Gaussian kernel for each observation. At the default setting, each group uses Scott’s rule. Its bandwidth is the sample standard deviation divided by the fifth root of the sample size. The curves stop at the observed minimum and maximum.

Try half the bandwidth to see finer detail or twice the bandwidth to smooth out small bumps. A peak that disappears with a small change may be a feature of the smoothing. Turn on the observations to check small samples. If all values in a group are identical, only a marker is shown.
