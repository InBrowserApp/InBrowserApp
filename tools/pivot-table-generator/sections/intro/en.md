## How to make a pivot table from CSV

Paste cells from Excel or Google Sheets, including the header row, or open a UTF-8 CSV or TSV file. Give every column a distinct name. If the columns look wrong, select the separator explicitly. To use a workbook, [export a sheet as CSV](/tools/spreadsheet-data-export/) first.

For a sales report, choose **Region** for rows and **Item** for columns. Select **Sum** and use **Quantity** as the value. If the North region has two tea orders for 2 and 5 units and one coffee order for 3, its row shows 7 for tea, 3 for coffee and 10 in total. Choose **Count rows** to count the three orders instead. Leave columns unset for one result per region.

## How totals and empty cells work

Each total uses the original records. For example, a group with values 2 and 4 and a group with just 12 have an overall average of **6**, calculated as `(2 + 4 + 12) / 3`. Averaging the two group averages would incorrectly give 7.5.

Row counts include records with empty values. Sum, average, minimum and maximum skip empty values. A blank result means there were no contributing records. A zero is a calculated result. Empty group labels form their own group. Labels are case-sensitive and groups appear in first-seen order.

## Copy or download the summary

Choose the decimal point or comma used by your numbers. Remove thousands separators, currency symbols and units first. Averages are rounded to 12 significant digits. Copy the table as tab-separated text for a spreadsheet or download a UTF-8 CSV. The export contains values without formulas. Labels that could start formulas get a leading apostrophe.

Your data stays in this browser. The input limit is 256 KiB, 100 columns and 50,000 cells. If there are too many groups, try a less detailed field or filter the data in the [CSV Editor](/tools/csv-editor/).
