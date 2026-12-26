import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["spreadsheet"],
  icon: "workflow",
  relatedTools: [
    "gantt-chart-maker",
    "business-days-calculator",
    "printable-weekly-schedule",
    "csv-editor",
  ],
  tags: [
    "critical path method",
    "project scheduling",
    "CPM schedule",
    "task dependencies",
    "total float",
    "free float",
    "early start",
    "late finish",
    "slack time",
  ],
})
