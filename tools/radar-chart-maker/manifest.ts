import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["spreadsheet"],
  relatedGroups: ["data-statistics"],
  icon: "chart-radar",
  relatedTools: ["bar-chart-maker", "line-graph-maker", "csv-editor"],
  tags: [
    "radar chart maker",
    "spider chart",
    "radar graph",
    "spider web diagram",
    "skill comparison",
    "plot spreadsheet data",
  ],
})
