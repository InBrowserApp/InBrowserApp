import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["date-calculations"],
  relatedTools: ["date-age-calculator", "business-days-calculator"],
  icon: "calendar-days",
  tags: ["random", "date", "date range", "calendar", "ISO 8601", "generator"],
})
