## How to convert a column of dates to YYYY-MM-DD

Copy one date column from your spreadsheet without its header. Paste it here, choose the input order and select `YYYY-MM-DD` for ISO 8601 dates. For example, with the day first, `9/2/2024` becomes `2024-02-09`. Blank rows stay in place, so you can paste the results beside the source column.

To keep the exact formatting and leading zeros, set the destination cells to plain text before pasting. You can also download the dates as a TXT file. The conversion runs in your browser.

## Does 03/04/2026 mean March or April?

With `DD/MM/YYYY`, the date is April 3. With `MM/DD/YYYY`, it is March 4. Automatic mode checks each row separately and asks you to choose the order when both readings are possible. A slash alone cannot tell you which convention the sender used.

For eight digits without separators, choose the order explicitly. For example, `20240229` in year-first order is February 29, 2024. The same day in 2023 is invalid. Years run from `0001` to `9999` in the Gregorian calendar. The tool changes the written format without shifting dates between time zones.

## Which dates can I paste?

Use numeric dates without times. For a value like `45292`, use the [Excel date converter](../excel-date-converter/). For seconds or milliseconds since 1970, use the [Unix timestamp converter](../unix-timestamp-converter/). To create a new range of dates, try the [date list generator](../date-list-generator/).
