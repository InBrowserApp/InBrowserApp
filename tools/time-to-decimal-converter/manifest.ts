import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["spreadsheet"],
  relatedGroups: ["time-calculations"],
  icon: "clock3",
  tags: [
    "time to decimal",
    "decimal hours to time",
    "timesheet conversion",
    "hours and minutes",
    "payroll hours",
    "HH:MM:SS",
    "billing",
  ],
  relatedTools: [
    "time-adder",
    "work-hours-calculator",
    "time-diff-calculator",
    "rounding-calculator",
  ],
})
