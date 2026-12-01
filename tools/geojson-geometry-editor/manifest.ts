import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geojson-data"],
  relatedTools: ["geojson-viewer", "geojson-validator", "geojson-simplifier"],
  category: "geo",
  secondaryCategories: ["json"],
  icon: "file-pen-line",
  tags: [
    "geojson",
    "geometry",
    "editor",
    "draw",
    "polygon",
    "vertex",
    "coordinates",
    "gis",
  ],
})
