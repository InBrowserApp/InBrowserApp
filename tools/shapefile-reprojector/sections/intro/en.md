## How to reproject Shapefiles

Open one or more ZIP files containing Shapefiles, or select the .shp, .dbf, .shx and .prj files together. Keep companion files with the same base name. Leave Source CRS blank to use each dataset’s .prj. If the .prj is missing or incorrect, enter the source CRS yourself. Choose a target and select Reproject datasets.

## What changes in the output

Reprojection changes X and Y, updates the geometry index and writes the target coordinate system to a new .prj. The tool keeps existing .dbf attributes, .cpg encoding and Z and M values. You can choose a supported EPSG code, PROJ string, or horizontal WKT definition.

## How to use the downloaded ZIP

Download a dataset ZIP or the ZIP for the whole batch. Extract the archive and open the .shp alongside its companion files in your GIS. Files that converted successfully remain available when another dataset needs a different source CRS. Reprojection and ZIP creation run in your browser.
