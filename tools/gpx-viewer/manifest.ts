import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["gpx-track-editing", "activity-track-viewing"],
  relatedTools: [
    "gpx-track-trimmer",
    "gpx-track-merge-split",
    "gpx-to-geojson-converter",
    "gpx-to-csv-converter",
  ],
  category: "geo",
  icon: "route",
  tags: [
    "gpx",
    "gps",
    "track",
    "route",
    "elevation",
    "hiking",
    "cycling",
    "map",
    "viewer",
  ],
})
