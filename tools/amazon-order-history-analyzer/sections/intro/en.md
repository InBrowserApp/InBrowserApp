## How much have I spent on Amazon?

Use your Amazon retail order history to see gross order value by year. Select a year to compare months with orders. Switch currencies to see each one separately. The summary shows the number of distinct orders and the largest order in that period. Copy it without including order IDs, product names or addresses.

In your Amazon account, request a copy of your data through the privacy section and include your order history. When the archive is ready, unzip it and choose `Retail.OrderHistory.1.csv` or `Order History.csv`. Open one retail file at a time. The browser reads it locally without asking for your Amazon password.

## Why can the order count differ from the row count?

An order can contain several products. For example, two rows with the same `Order ID` and line totals of 12.50 and 7.50 USD count as one 20.00 USD order. Another order for 5.00 USD brings the total to **25.00 USD across two orders**. The largest order is 20.00 USD.

The analyzer adds each row’s `Total Owed` or `Total Amount` once, without multiplying by `Quantity`. Repeated rows still contribute to the amount, so use the original file without overlapping copies. Dates use the calendar day written in `Order Date`, without a time zone conversion.

## Which rows are included?

Use a comma-separated UTF-8 file with English headers, an order ID, a date starting with `YYYY-MM-DD`, a three-letter `Currency` code and a nonnegative line total. Amounts use a decimal point, up to four decimal places and no thousands separators. The report counts skipped rows across the whole file.

Rows marked `Canceled` or `Cancelled` in `Order Status` or `Shipment Status` are excluded. Other statuses, including open orders, count if the row is usable. If status columns are missing or translated, canceled orders may remain. Separate refunds, digital purchase files and bank transactions are not reconciled. The result can differ from the net amount charged to your card.

Inspect individual rows in the [CSV editor](../csv-editor/) or group by other columns with the [pivot table generator](../pivot-table-generator/).
