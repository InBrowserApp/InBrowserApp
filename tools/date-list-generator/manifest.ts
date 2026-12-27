import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "business-days-calculator",
    "random-date-generator",
    "number-list-generator",
    "rrule-tester",
  ],
  tags: [
    "date list",
    "date range",
    "sequential dates",
    "date sequence",
    "weekdays",
    "weekends",
    "spreadsheet",
    "calendar",
    "ISO 8601",
  ],
})
