import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math"],
  relatedGroups: ["data-statistics"],
  icon: "chart-pie",
  relatedTools: [
    "percentage-calculator",
    "histogram-maker",
    "csv-editor",
    "monthly-budget-calculator",
  ],
  tags: [
    "pie chart maker",
    "pie graph",
    "circle graph",
    "pie chart generator",
    "donut chart",
    "doughnut chart",
    "percentage graph",
    "category shares",
  ],
})
