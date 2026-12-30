import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "clock3",
  tags: [
    "weekly timesheet",
    "printable time card",
    "time sheet template",
    "employee hours",
    "unpaid break",
    "clock in",
    "clock out",
    "PDF",
  ],
  relatedTools: [
    "work-hours-calculator",
    "clock-out-calculator",
    "printable-weekly-schedule",
  ],
})
