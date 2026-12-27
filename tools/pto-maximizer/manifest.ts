import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "pto-accrual-calculator",
    "business-days-calculator",
    "printable-yearly-calendar",
    "rotating-shift-schedule-generator",
  ],
  tags: [
    "PTO maximizer",
    "vacation day optimizer",
    "annual leave planner",
    "maximize annual leave",
    "longest break",
    "long weekend",
    "bridge days",
    "holidays",
  ],
})
