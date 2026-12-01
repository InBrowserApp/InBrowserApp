import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["time-calculations"],
  relatedTools: ["duration-calculator", "time-zone-converter"],
  icon: "clock3",
  tags: ["time", "difference", "duration", "calculator", "timezone", "utc"],
})
