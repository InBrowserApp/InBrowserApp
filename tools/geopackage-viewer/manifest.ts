import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["geojson-viewer", "epsg-coordinate-transformer"],
  category: "geo",
  icon: "database",
  tags: [
    "geopackage",
    "gpkg",
    "sqlite",
    "gis",
    "vector",
    "layers",
    "map",
    "viewer",
  ],
})
