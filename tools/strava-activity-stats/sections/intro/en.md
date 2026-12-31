## How to get your Strava activity history

On the Strava website, go to **Settings → My Account**. Under the account download option, select **Get Started** and request your archive. Follow the link in the email, unzip the download and choose `activities.csv` from the top folder. A single GPX file or a spreadsheet saved with renamed columns will not work.

Your file is processed in this browser. No sign-in or account connection is needed here. The summary leaves out activity names, descriptions and routes. Check the numbers and activity labels before sharing a copy.

## Compare years and sports

Select a year to see how your activities break down by sport, or choose a sport to compare years. Combine both filters to isolate one season of running or cycling. The year comes from the exported date, without time zone adjustments. Each row counts once, even if two rows describe the same workout.

For example, a 5 km run and a 20 km ride add up to 25 km, about 15.53 miles. Selecting the run type alone gives 5 km. To inspect a single recorded route, open the corresponding file in the [FIT viewer](../fit-viewer/).

## Which measurements are included?

The standard export has two distance columns. This tool uses the second one in meters, avoiding the rounded display distance. Moving time (`hh:mm:ss`) uses seconds spent moving, excluding stops as recorded by Strava. Elevation gain adds uphill meters without subtracting descents. Totals are converted before rounding.

Rows without a numeric activity ID, a four-digit year or an activity type are skipped. Missing or invalid measurements are left out of their own totals. A stationary workout can count as an activity with no distance. For a single run, use the [running pace calculator](../running-pace-calculator/) to relate time and distance.
