import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["spreadsheet"],
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "sankey-diagram-maker",
    "bar-chart-maker",
    "customer-churn-rate-calculator",
    "csv-editor",
  ],
  icon: "chart-bar",
  tags: [
    "funnel chart maker",
    "conversion funnel calculator",
    "sales funnel",
    "step conversion",
    "drop-off rate",
    "marketing analytics",
    "Excel",
    "PNG",
    "SVG",
  ],
})
