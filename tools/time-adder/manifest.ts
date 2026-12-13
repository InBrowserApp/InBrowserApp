import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calculator",
  relatedGroups: ["time-calculations"],
  relatedTools: [
    "work-hours-calculator",
    "time-diff-calculator",
    "duration-calculator",
  ],
  tags: [
    "time adder",
    "time calculator",
    "hours",
    "minutes",
    "seconds",
    "duration",
    "subtract time",
    "decimal hours",
  ],
})
