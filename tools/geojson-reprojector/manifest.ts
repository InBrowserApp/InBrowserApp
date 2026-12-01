import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geojson-data"],
  relatedTools: [
    "epsg-coordinate-transformer",
    "geojson-viewer",
    "geojson-validator",
    "geojson-geometry-editor",
  ],
  category: "geo",
  secondaryCategories: ["json"],
  icon: "globe",
  tags: [
    "geojson",
    "reproject",
    "projection",
    "crs",
    "epsg",
    "coordinate system",
    "gis",
    "batch",
  ],
})
