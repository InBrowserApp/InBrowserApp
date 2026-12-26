import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["spreadsheet"],
  icon: "network",
  tags: [
    "org chart maker",
    "organizational chart",
    "organisation chart",
    "reporting structure",
    "employee hierarchy",
    "Excel org chart",
    "CSV",
    "team structure",
  ],
  relatedTools: [
    "csv-editor",
    "mermaid-previewer",
    "gantt-chart-maker",
    "online-whiteboard",
  ],
})
