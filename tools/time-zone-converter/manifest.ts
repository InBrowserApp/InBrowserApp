import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["time-zones"],
  relatedTools: ["meeting-time-planner", "time-diff-calculator"],
  icon: "globe",
  tags: ["time", "timezone", "converter", "utc", "offset", "dst", "clock"],
})
