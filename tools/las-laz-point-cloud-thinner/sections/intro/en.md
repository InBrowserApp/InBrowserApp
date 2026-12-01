## Open a LAS or LAZ point cloud

Open a `.las` or `.laz` file from a LiDAR survey, drone flight, or 3D scan. LAZ is the compressed form of LAS. The original point count appears before you run thinning. Use the terrain example to try both methods with the same cloud.

## Choose how to reduce the point count

**Keep every Nth point** samples the point records in their stored order. A value of 4 keeps the first point and every fourth point after it. Use this method for a predictable reduction when preparing a smaller cloud for analysis or visualization.

**Keep one point per voxel** groups points into a three-dimensional grid. The first original point in each occupied cube is retained. A larger voxel size removes more points from dense areas. Enter the size in the file’s coordinate units. For example, a voxel size of 1 represents a one-metre cube when the source coordinates use metres.

## Export the thinned point cloud as LAS

Compare the retained and removed point counts, then download the result as an uncompressed `.las` file. The export retains the selected points’ original coordinates, classification, intensity, available color, and extra attributes. It keeps the source coordinate reference system when present and recalculates the point counts and bounds. The output LAS file can be larger than a compressed LAZ source.

## Supported LAS and LAZ files

The tool supports LAS 1.0 through 1.4 with point formats 0–3 and 6–8. Files with waveform point formats need a waveform-aware workflow. If your file uses LASzip compatibility mode, first export it in its native LAS point format. Thinning runs on your device. Large clouds take longer to process, and you can cancel and change the sampling settings at any time.
