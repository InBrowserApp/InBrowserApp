import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "route",
  tags: [
    "nmea",
    "nmea 0183",
    "gpx",
    "gps",
    "gnss",
    "track",
    "rmc",
    "gga",
    "converter",
  ],
  relatedGroups: ["gpx-track-editing", "geospatial-conversion"],
  relatedTools: ["gpx-viewer", "gpx-to-csv-converter", "gpx-time-shifter"],
})
