import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["spreadsheet"],
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "bar-chart-maker",
    "pareto-chart-maker",
    "line-graph-maker",
    "csv-editor",
  ],
  icon: "chart-bar",
  tags: [
    "waterfall chart maker",
    "bridge chart",
    "running total",
    "subtotals",
    "variance analysis",
    "cash flow",
    "financial chart",
    "Excel",
    "PNG",
    "SVG",
  ],
})
