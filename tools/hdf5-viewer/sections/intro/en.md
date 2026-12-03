## Open an HDF5 file

Choose **Open HDF5 file** or drop an `.h5` or `.hdf5` file onto the viewer. HDF5 stores scientific and engineering data in a hierarchy of groups and datasets. Expand a group in **File contents** to find its datasets, or select the root group to inspect file-level attributes.

## Read dataset attributes and array slices

Select a dataset to see its data type and shape. Use **Attributes** to inspect metadata such as units, labels, and descriptions alongside the stored values. The **Data** tab shows a small range of the array. For arrays with three or more dimensions, enter the index for each leading axis and use **First row** and **First column** to choose a range in the last two dimensions. Select **Read slice** to update the table. Indices start at zero.

## Browse your file locally

The viewer runs in a browser worker and reads the selected parts of your file on your device. It can read typical HDF5 numeric, text, and compound data, including gzip-compressed datasets. Links to other files show their targets. Datasets that require an additional filter or data in another file may show metadata only.
