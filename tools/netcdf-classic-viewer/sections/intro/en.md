## Open a NetCDF Classic file

Choose **Open NetCDF file** or drop a `.nc` file onto the viewer. CDF-1 and CDF-2 are common formats for weather, ocean, and other gridded scientific data. Use **Try an example** to explore a small set of ocean observations. The viewer reads the file header and short value previews locally in your browser.

## Check variables, dimensions, and attributes

In **Variables**, choose a variable to see its data type, dimension order, shape, and attributes. Units and descriptions are often stored as attributes. In **Dimensions**, see each dimension’s length and identify an unlimited dimension, such as a time axis that can grow as observations are added. Open **Global attributes** for information about the whole file, such as its title, source, and conventions.

## Interpret the stored values

**Stored values** shows a sample from the start of a variable in file order. Values appear as stored. For a packed variable, its attributes may describe how to interpret the stored numbers using `scale_factor`, `add_offset`, and `_FillValue`. This viewer reads the CDF-1 and CDF-2 encodings of NetCDF Classic. NetCDF-4 and CDF-5 use different encodings.
