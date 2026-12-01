import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["time"],
  icon: "clock3",
  relatedGroups: ["gpx-track-editing"],
  relatedTools: ["gpx-viewer", "gpx-to-csv-converter", "gpx-track-trimmer"],
  tags: ["gpx", "gps", "track", "timestamp", "time shift", "offset", "utc"],
})
