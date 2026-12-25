import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["pdf"],
  icon: "calendar-days",
  tags: [
    "yearly calendar",
    "annual calendar",
    "year at a glance",
    "one page calendar",
    "academic calendar",
    "school year",
    "fiscal year",
    "A4",
    "US Letter",
    "printable PDF",
  ],
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "printable-monthly-calendar",
    "printable-weekly-schedule",
    "iso-week-number-calculator",
  ],
})
