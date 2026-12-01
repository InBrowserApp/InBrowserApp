import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "arrow-left-right",
  relatedGroups: ["geospatial-conversion", "gpx-track-editing"],
  relatedTools: ["gpx-viewer", "kml-geojson-converter", "gpx-track-trimmer"],
  tags: [
    "gpx",
    "kml",
    "converter",
    "google-earth",
    "gps",
    "track",
    "route",
    "waypoint",
  ],
})
