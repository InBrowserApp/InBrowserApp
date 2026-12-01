import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["gpx-track-editing"],
  relatedTools: ["gpx-viewer", "gpx-to-geojson-converter"],
  category: "geo",
  icon: "scissors",
  tags: [
    "gpx",
    "gps",
    "track",
    "trimmer",
    "crop",
    "privacy",
    "anonymize",
    "hiking",
    "cycling",
  ],
})
