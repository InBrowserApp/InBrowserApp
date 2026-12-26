import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["geo", "games"],
  icon: "footprints",
  relatedTools: [
    "gpx-viewer",
    "sunrise-sunset-calculator",
    "speed-distance-time-calculator",
    "steps-to-distance-calculator",
  ],
  tags: [
    "hiking time",
    "Naismith's rule",
    "walking time",
    "elevation gain",
    "trekking",
    "trail planning",
    "ascent",
    "hike duration",
  ],
})
