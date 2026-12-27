## How to list all dates between two dates

Choose the start and end dates. Leave **Days** at an interval of **1** for every calendar day, or choose **Weeks** and enter **2** for a fortnightly schedule starting on the first date. The end date appears only if it falls on the schedule. To list just weekdays or weekends, select the corresponding days of the week.

For example, from Friday `2026-05-01` through Tuesday `2026-05-05`, **Monday to Friday** returns May 1, 4 and 5. Public holidays are included. To count working days with specific holidays excluded, use the [business days calculator](../business-days-calculator/).

## What happens on the 29th, 30th or 31st?

Monthly dates follow the original day of the month. A monthly list starting on `2024-01-31` continues with `2024-02-29`, `2024-03-31` and `2024-04-30`. Starting on April 30 gives May 30, even though April 30 is the last day of its month. For more complex calendar rules, try the [RRULE tester](../rrule-tester/).

## Paste dates into Excel or Google Sheets

The default `YYYY-MM-DD` format keeps years, months and days in order when sorted as text. A date like `03/04/2026` can mean March 4 or April 3 depending on regional settings. Format the destination column as text before pasting to preserve the exact display.

Add the weekday column to put each day name after a tab. Copy the list or download a UTF-8 text file with one row per date. Lists can contain up to 10,000 dates. Calendar dates follow Gregorian leap years and do not shift with daylight saving time.
