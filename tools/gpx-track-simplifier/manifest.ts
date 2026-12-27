import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  icon: "route",
  relatedGroups: ["gpx-track-editing"],
  relatedTools: [
    "gpx-viewer",
    "gpx-track-trimmer",
    "gpx-track-merge-split",
    "geojson-simplifier",
  ],
  tags: [
    "GPX simplifier",
    "reduce GPX points",
    "compress GPX",
    "GPS track",
    "track points",
    "track simplification",
    "hiking",
    "cycling",
  ],
})
