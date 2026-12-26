import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "list-ordered",
  tags: [
    "ABC inventory analysis",
    "ABC classification",
    "annual consumption value",
    "SKU ranking",
    "Pareto",
    "inventory management",
    "cycle counting",
  ],
  relatedTools: [
    "eoq-calculator",
    "reorder-point-calculator",
    "pareto-chart-maker",
    "csv-editor",
  ],
})
