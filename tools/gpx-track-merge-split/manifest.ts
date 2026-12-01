import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "route",
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["gpx-track-trimmer", "gpx-viewer", "gpx-kml-converter"],
  tags: ["gpx", "merge", "split", "join", "combine", "segment", "gps", "track"],
})
