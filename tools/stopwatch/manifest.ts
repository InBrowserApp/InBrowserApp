import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["timers"],
  relatedTools: ["timer", "duration-calculator"],
  icon: "wrench",
  tags: ["time", "stopwatch", "lap", "timer", "elapsed"],
})
