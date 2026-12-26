import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["spreadsheet"],
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "waterfall-chart-maker",
    "monthly-budget-calculator",
    "csv-editor",
    "mermaid-previewer",
  ],
  icon: "network",
  tags: [
    "Sankey diagram maker",
    "Sankey chart",
    "flow diagram",
    "energy flow",
    "budget visualization",
    "money flow",
    "Excel",
    "PNG",
    "SVG",
  ],
})
