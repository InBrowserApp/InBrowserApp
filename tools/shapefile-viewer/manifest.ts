import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["geojson-viewer", "epsg-coordinate-transformer"],
  category: "geo",
  icon: "layers",
  tags: [
    "shapefile",
    "shp",
    "dbf",
    "shx",
    "prj",
    "esri",
    "gis",
    "map",
    "viewer",
    "zip",
  ],
})
