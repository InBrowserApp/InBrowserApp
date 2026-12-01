import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["date-calculations"],
  relatedTools: ["date-age-calculator", "random-date-generator"],
  icon: "clock3",
  tags: ["time", "date", "business-day", "calculator", "holiday", "schedule"],
})
