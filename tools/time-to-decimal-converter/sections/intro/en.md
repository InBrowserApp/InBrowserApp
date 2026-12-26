## Converting a timesheet to decimal hours

Paste one duration per row. You can mix hours and minutes, hours with seconds and decimal hours in the same column. Copy either result column back into your spreadsheet. Blank rows stay in place. Each row is converted separately.

For example, **7:30 is 7.5 hours** because 30 minutes is half an hour. Entering 7.30 as a decimal means 7 hours and 18 minutes. A colon separates time units, while the decimal separator marks a fraction of an hour.

## How to convert in either direction

- **Time to decimal**. Divide minutes by 60 and seconds by 3,600, then add both to the hours. For `2:15:36`, the result is `2 + 15/60 + 36/3600 = 2.26` hours.
- **Decimal to time**. Multiply by 3,600 and round to the nearest second. For 7.25 hours, 26,100 seconds becomes `7:15:00`.
- **Long shifts and corrections**. A duration of `27:15` gives 27.25 hours. A deduction of `-0:30` gives −0.5 hours. In spreadsheets, use the elapsed time format `[h]:mm:ss` to display hours beyond 24.

## Rounding for billing and payroll

The decimal column uses up to the selected number of places. Four places preserve whole seconds when converted back. With two places, one minute rounds to 0.02 hours, which converts back to 72 seconds. The time column always uses the original input.

If you need a total, use the [time adder](/tools/time-adder/) before rounding. For start and end times with breaks, use the [work hours calculator](/tools/work-hours-calculator/).
