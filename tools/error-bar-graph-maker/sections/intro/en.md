## Make an error bar graph from measurement data

Paste a table from a spreadsheet or open a CSV or TSV file to plot measurements with error bars. Use repeated measurements to calculate group means and their variability, or bring values and error distances you already calculated. Each point shows the measured or calculated center. The capped line shows the error interval.

## Format your data

### Repeated measurements

Select **Repeated measurements** and include two columns. The first is a group name or numeric X value, and the second is one measurement. To plot three measurements for group A, enter a header such as `Group,Measurement`, then enter `A,8`, `A,10`, and `A,12` on separate rows. These measurements give a mean of 10 and a sample standard deviation of 2.

### Values with calculated errors

Select **Values with errors** when you already know the center and the size of the error bars. A row such as `A,10,2` plots a point at 10 with ends at 8 and 12. With four columns, `A,10,1,3` plots ends at 9 and 13. Enter error distances from the center, in the same units as the measurement. Use **First row has column names** to tell the tool whether to read or skip your first row.

## Choose what the error bars represent

For repeated measurements, the **Sample standard deviation (SD)** describes how much the individual measurements vary around their mean. **Standard error of the mean (SEM)** estimates the precision of the mean for independent measurements. The tool divides the sample SD by the square root of the number of measurements to calculate SEM. With only one measurement in a group, the graph shows the point without an error bar.

When you supply errors directly, use **Error bar label** to identify what the distances mean in your analysis, such as SD or a 95% confidence interval. State the error definition and sample size in the accompanying report so readers can interpret the intervals.

## Label, scale, and export the graph

Use **Categories** for groups such as controls or treatments. Select **Numeric values** to place time points, doses, or other numbers at their actual spacing on the X-axis. Set the axis labels and units before exporting. For example, enter Time and min for the X-axis to show Time (min).

Choose **Download PNG** to insert the graph into a report or presentation, or **Download SVG** to keep the markers, axes, and text editable. Import, calculations, and exports run in your browser.
