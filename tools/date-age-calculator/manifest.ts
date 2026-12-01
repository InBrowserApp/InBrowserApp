import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["date-calculations"],
  relatedTools: ["business-days-calculator", "duration-calculator"],
  icon: "clock3",
  tags: ["date", "age", "calculator", "calendar", "birthday", "time"],
})
