## Export TCX training data for Excel

Open a UTF-8 `.tcx` activity or course, check the preview and download a UTF-8 CSV. Each trackpoint becomes one row in file order. Use the lap and track numbers to group samples. The timestamps keep their original time zone offsets. Recording intervals can vary, so use the time column for charts.

## Reading the measurements

Only columns with data appear. For example, an indoor ride can have `heart_rate_bpm` and `power_w` without a route. A blank cell means the reading is missing or invalid. A recorded 0 W stays zero. Distance and altitude are in meters and speed is in meters per second.

Speed, watts and running cadence come from Garmin TPX extensions. The CSV keeps running cadence separate from cycling cadence and reports the original count per minute. Some devices count strides, so a value of 85 can correspond to 170 steps per minute.

## What stays private?

Processing stays in your browser. GPS coordinates are off by default. The CSV uses English headers and decimal points and skips names, notes and lap summaries. Times and sensor readings can still identify a workout. To inspect a route, open the [TCX viewer](../tcx-viewer/). For a FIT file, use [FIT to CSV](../fit-to-csv-converter/).
