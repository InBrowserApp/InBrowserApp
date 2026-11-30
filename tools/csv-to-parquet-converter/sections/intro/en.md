## How to convert CSV to Parquet

Drop a UTF-8 CSV file or select **Choose CSV file**. The converter detects common delimiters, including commas, semicolons, tabs, and pipes. Use the delimiter menu to correct the detection. Leave the header option on to use the first row as column names, or turn it off if the first row contains data. Try the sample file to see the conversion without opening your own data.

Review the column types and example values, then select **Download Parquet**. The download is an Apache Parquet file with Snappy compression. You can query it with DuckDB or read it in Python with pandas and PyArrow. Parquet stores data by column, so analytics engines can read just the columns a query needs.

## Column types and leading zeros

CSV stores values as text. The converter checks all data rows and suggests a Parquet type for each column: text, signed 64-bit integer, double-precision number, boolean (`true` or `false`), or ISO calendar date (`YYYY-MM-DD`). Empty fields and missing cells become null. You can change a column to Text or choose another available type that fits its values.

Digit strings with leading zeros default to Text. Keep that type for ZIP codes, product codes, and customer IDs so a value like `00123` stays `00123`. An integer stores it as `123`. Double-precision numbers can round decimal values, so keep exact decimal strings as Text when their original representation matters.

## Local processing and converting Parquet back to CSV

The file is read and converted in a background worker in your browser. Nothing is uploaded. The maximum file size depends on available browser memory. Use the linked Parquet Viewer to check the output schema, browse rows, or export the full Parquet file as CSV.
