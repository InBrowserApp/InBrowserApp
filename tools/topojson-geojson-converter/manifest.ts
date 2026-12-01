import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["json"],
  icon: "arrow-left-right",
  relatedGroups: ["geospatial-conversion", "geojson-data"],
  relatedTools: [
    "geojson-viewer",
    "geojson-geometry-editor",
    "geopackage-geojson-converter",
  ],
  tags: [
    "topojson",
    "geojson",
    "converter",
    "topology",
    "shared arcs",
    "gis",
    "vector",
  ],
})
