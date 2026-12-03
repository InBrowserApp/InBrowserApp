## Open an Arrow or Feather file

Choose **Open data file** or drop an `.arrow` or `.feather` file onto the viewer. Apache Arrow IPC files and streams are supported. Feather v2 uses the same Arrow IPC file format. The viewer reads uncompressed data as well as LZ4 and Zstandard compression. If you have a Feather v1 file, save it as Feather v2 in the program that created it.

## Browse rows and read the schema

In **Data**, use the page controls to browse the records. Select a cell to see its full value, including long text, lists, and nested records. The table shows missing values as `null`. In **Schema**, check each column’s data type, follow the indented fields in nested types, and see whether a field can contain null values.

## Check numbers and timestamps locally

The viewer preserves the digits of 64-bit integers and decimals. Timestamps with a time zone are displayed in UTC, with the original time zone and precision indicated in the schema. The file is decoded in a browser worker on your device. How large a file you can open depends on the memory available in your browser.
