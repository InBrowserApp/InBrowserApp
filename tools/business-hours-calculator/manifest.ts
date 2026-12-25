import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "calendar-clock",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "business-days-calculator",
    "work-hours-calculator",
    "time-diff-calculator",
  ],
  tags: [
    "business hours calculator",
    "working hours between dates",
    "office hours",
    "SLA deadline",
    "add business hours",
    "working days",
    "response time",
    "holidays",
  ],
})
