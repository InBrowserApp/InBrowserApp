import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "spreadsheet"],
  relatedGroups: ["data-statistics"],
  icon: "chart-bar",
  relatedTools: [
    "bar-chart-maker",
    "pie-chart-maker",
    "histogram-maker",
    "csv-editor",
  ],
  tags: [
    "Pareto chart maker",
    "Pareto diagram",
    "Pareto analysis",
    "cumulative percentage",
    "80/20 rule",
    "quality control",
  ],
})
