import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["games"],
  relatedGroups: ["time-calculations"],
  relatedTools: ["stopwatch", "fit-viewer", "gpx-viewer", "time-adder"],
  icon: "footprints",
  tags: [
    "running pace",
    "finish time",
    "5K",
    "10K",
    "marathon",
    "race splits",
    "min/km",
    "min/mile",
  ],
})
