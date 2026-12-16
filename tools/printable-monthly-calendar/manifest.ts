import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["pdf"],
  icon: "calendar-days",
  tags: [
    "printable calendar",
    "blank calendar",
    "monthly planner",
    "calendar maker",
    "month grid",
    "A4",
    "US Letter",
    "PDF",
  ],
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "rotating-shift-schedule-generator",
    "iso-week-number-calculator",
    "graph-paper-generator",
  ],
})
