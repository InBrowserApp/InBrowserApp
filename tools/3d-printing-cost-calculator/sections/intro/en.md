## Estimate filament cost for a 3D print

After slicing, enter the job’s total filament use in grams under **Filament used**. Use the slicer’s total for the whole print, including supports and any purge material it reports. Enter the **Spool price** you paid and the **Net filament weight per spool** shown on the spool label. Filament cost is the spool price multiplied by the fraction of the filament you used.

Enter **Parts in this job** to divide the job cost by the number of finished parts on the plate. For a plate with several pieces, use the filament and time estimates for the whole plate. Use the same currency for all prices. The currency selector changes how amounts are displayed.

## Include power and printer time

Open **Electricity and machine costs** and enter the job’s **Print time** from your slicer. To estimate electricity, use your printer’s average power draw in watts and the rate per kilowatt-hour from your electricity bill. Multiply the average watts by the print time in hours, then divide by 1,000 to get kilowatt-hours. Printer power can vary with warm-up, material, and bed temperature. A plug-in power meter can give you a useful average for a typical print.

If you track equipment wear and maintenance, enter what those costs amount to per printer hour under **Machine cost per hour**. For a selling price, account for labor, packaging, and profit separately.

## Work through an example

Choose **Try an example** for a 120 g job on a 1,000 g spool that costs 25. The filament costs 3.00. At an average of 100 W, a four-hour job uses 0.4 kWh. At 0.25 per kWh, that adds 0.10. A machine rate of 0.50 per hour adds 2.00. The total is 5.10, or 2.55 per part on a plate with two parts.

To inspect the sliced job and its toolpaths, open the [G-code Viewer](../gcode-viewer/).
