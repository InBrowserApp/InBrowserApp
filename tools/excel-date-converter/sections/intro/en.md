## Why did my Excel date turn into a number?

Excel stores dates as day counts. A CSV export or a cell formatted as a number can expose that value. Paste one column here to convert each number into a date and each date into a serial number. Copy the results back into your sheet. Blank rows keep the column aligned, and the data stays in your browser.

In the **1900** system, `40729` means `2011-07-05`. The fractional part is the time of day, so `40729.5` means `2011-07-05 12:00:00`. In reverse, `2011-07-05 06:00` gives `40729.25`. Times are rounded to the nearest second. No time zone adjustment is applied.

## Which date system should I choose?

Most workbooks use **1900**, where `1` is `1900-01-01`. Some older Mac workbooks use **1904**, where `0` is `1904-01-01`. The same date has serial numbers **1,462 days** apart. For example, `2011-07-05` is `39267` in the 1904 system. If dates look about four years off, check the workbook setting before changing the data.

For compatibility with early spreadsheet software, Excel counts a fictitious leap day in 1900. Serial `59` is February 28 and `61` is March 1. This converter flags day `60` instead of returning an incorrect date.

## How to paste dates back into Excel

Use year-month-day order to avoid ambiguity. Enter numbers without thousands separators. Format the destination cells as **Date** or **Time** to display serials as dates or times. To keep the converted date strings exactly as shown, format the destination as **Text** before pasting.

For seconds since 1970, use the [Unix timestamp converter](/tools/unix-timestamp-converter/). To inspect the original cell formatting, open the workbook in the [Excel viewer](/tools/xlsx-viewer/).
