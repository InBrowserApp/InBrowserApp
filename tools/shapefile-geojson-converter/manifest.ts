import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["json"],
  icon: "arrow-left-right",
  relatedGroups: ["geospatial-conversion"],
  relatedTools: ["shapefile-viewer", "geojson-viewer", "geojson-validator"],
  tags: [
    "shapefile",
    "shp",
    "geojson",
    "converter",
    "gis",
    "esri",
    "zip",
    "dbf",
    "wgs84",
  ],
})
