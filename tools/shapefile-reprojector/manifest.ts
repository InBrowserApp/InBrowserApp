import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: [
    "geojson-reprojector",
    "shapefile-viewer",
    "shapefile-geojson-converter",
    "epsg-coordinate-transformer",
  ],
  category: "geo",
  icon: "globe",
  tags: [
    "shapefile",
    "shp",
    "reproject",
    "projection",
    "crs",
    "epsg",
    "gis",
    "batch",
  ],
})
