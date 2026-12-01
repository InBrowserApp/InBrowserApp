import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["financial-calculators"],
  relatedTools: [
    "loan-amortization-calculator",
    "compound-interest-calculator",
  ],
  icon: "chart-no-axes-column-increasing",
  tags: ["gross margin", "markup", "gross profit", "selling price", "cost"],
})
