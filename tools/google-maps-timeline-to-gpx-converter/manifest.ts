import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  icon: "route",
  tags: [
    "Google Maps Timeline",
    "Timeline.json",
    "location-history.json",
    "Timeline to GPX",
    "location history",
    "GPS track",
    "geotag photos",
  ],
  relatedGroups: ["gpx-track-editing", "geospatial-conversion"],
  relatedTools: [
    "gpx-viewer",
    "gpx-to-csv-converter",
    "gpx-track-trimmer",
    "gpx-time-shifter",
  ],
})
