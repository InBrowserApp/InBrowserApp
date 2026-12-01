import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["clock-synchronization"],
  relatedTools: ["time-zone-converter", "time-diff-calculator"],
  category: "network",
  icon: "network",
  tags: ["time", "clock", "timezone", "network"],
})
