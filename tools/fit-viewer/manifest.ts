import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["activity-track-viewing"],
  relatedTools: ["tcx-viewer"],
  category: "geo",
  icon: "activity",
  tags: ["fit", "fit to gpx", "garmin", "gps", "activity", "course", "map"],
})
