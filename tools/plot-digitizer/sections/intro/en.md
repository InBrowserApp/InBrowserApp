## How to extract data from a graph image

Use the Plot Digitizer when a research paper publishes an X–Y graph but the underlying data is unavailable. It turns the points you pick from a line chart or scatter plot into estimated X and Y values for reproducing a figure, comparing results, or checking a model.

1. Open a screenshot or image of a single plot with readable axis labels. If the figure is in a PDF, take a screenshot and include both axes.
2. Choose linear or logarithmic scaling for each axis. Mark X1 and X2 on the horizontal axis and Y1 and Y2 on the vertical axis, then enter the number printed at each tick. Pick ticks far apart to improve accuracy.
3. Select **Start picking points**. Click the center of a scatter marker or follow a line at the intervals you need. Zoom in on crowded areas and remove any misplaced points from the table.
4. Select **Download CSV**. The file contains `x` and `y` columns in the order you picked the points. Keep a note of the axis units and the source figure when you reuse the data.

## How to tell whether an axis is logarithmic

Values such as 0, 10, 20, and 30 at even intervals indicate a linear scale. Equal spacing between 1, 10, 100, and 1000 indicates a logarithmic scale. Enter the values printed on the axis, such as 100, when you calibrate. A point halfway between 10 and 100 reads about 31.6 on a logarithmic axis. You can mix scales, for example a linear X axis and a logarithmic Y axis.

## What affects the accuracy of digitized points?

Use a sharp image and place the calibration markers at the centers of widely spaced ticks. After calibrating, pick a grid intersection with known values as a quick check, then remove that point before exporting. Use a separate CSV for each series if lines or markers overlap. The output estimates what is visible in the figure. Image resolution, line thickness, and the placement of your clicks determine how closely those estimates match the original measurements.
