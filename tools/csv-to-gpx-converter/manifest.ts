import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["spreadsheet"],
  icon: "route",
  relatedGroups: ["geospatial-conversion"],
  relatedTools: [
    "gpx-viewer",
    "csv-excel-coordinate-map",
    "gpx-to-csv-converter",
  ],
  tags: [
    "gpx",
    "csv",
    "tsv",
    "latitude",
    "longitude",
    "spreadsheet",
    "gps",
    "track",
    "route",
    "waypoint",
    "converter",
  ],
})
