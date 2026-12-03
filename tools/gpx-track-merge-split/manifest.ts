import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "route",
  relatedGroups: ["gpx-track-editing"],
  relatedTools: ["gpx-track-trimmer", "gpx-viewer"],
  tags: ["gpx", "merge", "split", "join", "combine", "segment", "gps", "track"],
})
