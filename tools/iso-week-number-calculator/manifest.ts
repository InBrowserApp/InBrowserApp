import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "date-age-calculator",
    "business-days-calculator",
    "work-hours-calculator",
  ],
  tags: [
    "week number",
    "calendar week",
    "ISO 8601",
    "ISO week year",
    "week 53",
  ],
})
