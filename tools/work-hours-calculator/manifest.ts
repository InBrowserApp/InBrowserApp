import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["time-calculations"],
  relatedTools: ["time-diff-calculator", "business-days-calculator"],
  tags: [
    "work hours",
    "timesheet",
    "time card",
    "shift",
    "break",
    "decimal hours",
  ],
})
