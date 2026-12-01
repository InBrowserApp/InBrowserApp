import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["spreadsheet"],
  icon: "map",
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["geojson-viewer", "csv-editor", "xlsx-viewer"],
  tags: [
    "csv",
    "excel",
    "xlsx",
    "coordinates",
    "latitude",
    "longitude",
    "map",
    "plot",
    "geojson",
  ],
})
