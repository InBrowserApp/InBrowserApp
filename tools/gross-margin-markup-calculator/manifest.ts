import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["pricing-calculations"],
  relatedTools: ["unit-price-calculator", "sales-tax-calculator"],
  icon: "chart-no-axes-column-increasing",
  tags: ["gross margin", "markup", "gross profit", "selling price", "cost"],
})
