import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["spreadsheet"],
  icon: "chart-gantt",
  relatedTools: [
    "printable-weekly-schedule",
    "business-days-calculator",
    "csv-editor",
    "mermaid-previewer",
  ],
  tags: [
    "Gantt chart maker",
    "project timeline",
    "project schedule",
    "spreadsheet to Gantt",
    "timeline chart",
    "task progress",
    "Gantt diagram",
  ],
})
