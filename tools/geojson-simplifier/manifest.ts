import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["json"],
  icon: "scissors",
  relatedGroups: ["geojson-data"],
  relatedTools: [
    "geojson-viewer",
    "geojson-validator",
    "shapefile-geojson-converter",
  ],
  tags: [
    "geojson",
    "simplify",
    "geometry",
    "vertices",
    "polygon",
    "linestring",
    "topology",
    "gis",
  ],
})
