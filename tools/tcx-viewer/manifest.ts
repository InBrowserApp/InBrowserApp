import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["fit-viewer", "gpx-viewer", "gpx-to-geojson-converter"],
  category: "geo",
  icon: "route",
  tags: [
    "tcx",
    "tcx to gpx",
    "training center xml",
    "garmin",
    "gps",
    "track",
    "course",
    "map",
  ],
})
