import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  relatedGroups: ["gpx-track-editing"],
  relatedTools: ["gpx-viewer", "gpx-track-trimmer"],
  category: "geo",
  icon: "eye-off",
  tags: [
    "gpx",
    "gps",
    "track",
    "privacy",
    "zones",
    "redact",
    "location",
    "running",
    "cycling",
  ],
})
