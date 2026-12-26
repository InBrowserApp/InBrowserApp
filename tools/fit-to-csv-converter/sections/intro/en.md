## Export workout samples from a FIT file

Open a `.fit` activity or course from a Garmin watch, bike computer or training app. Check the preview and download a UTF-8 CSV for Excel or another spreadsheet. Processing stays in your browser. GPS coordinates are off by default. Even without them, timestamps and sensor readings can be personal.

## How to read the CSV

Each FIT record becomes one row in the original order. Recording intervals can vary. Use the UTC timestamps to plot a workout over time. Relative timestamps do not become calendar dates. If the file contains several joined FIT files, the file number identifies each part.

Columns appear only when data is available. Blank cells mean a measurement is missing. For example, an indoor cycling session can have `power_w` and `heart_rate_bpm` without a GPS track. A power reading of 0 W stays zero. Speed is in meters per second, and distance and altitude are in meters. Enhanced speed and altitude take precedence over their standard fields.

## What the export leaves out

The CSV uses stable English column names and decimal points. It covers common record fields and omits lap summaries, events and custom developer fields. Cadence is in cycles per minute as recorded and may differ from a running app’s steps per minute. To inspect the route or download GPX, open the [FIT viewer](../fit-viewer/). For a GPX track, use [GPX to CSV](../gpx-to-csv-converter/).
