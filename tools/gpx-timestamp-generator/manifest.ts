import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["time"],
  icon: "calendar-clock",
  relatedGroups: ["gpx-track-editing"],
  relatedTools: [
    "gpx-time-shifter",
    "gpx-viewer",
    "gpx-track-trimmer",
    "gpx-to-csv-converter",
  ],
  tags: [
    "add timestamps to GPX",
    "GPX timestamp generator",
    "GPS track",
    "GPX time",
    "track replay",
    "average speed",
    "track duration",
  ],
})
