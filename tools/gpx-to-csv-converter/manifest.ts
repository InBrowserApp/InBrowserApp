import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  relatedGroups: ["geospatial-conversion"],
  relatedTools: [
    "gpx-viewer",
    "csv-excel-coordinate-map",
    "gpx-to-geojson-converter",
  ],
  tags: [
    "gpx",
    "csv",
    "spreadsheet",
    "gps",
    "track",
    "route",
    "waypoint",
    "converter",
  ],
})
