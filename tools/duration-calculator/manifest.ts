import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["time-calculations"],
  relatedTools: ["time-adder", "time-diff-calculator", "date-age-calculator"],
  icon: "globe",
  tags: ["time", "duration", "calculator", "iso-8601", "timezone", "timestamp"],
})
