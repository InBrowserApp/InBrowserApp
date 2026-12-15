import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["pricing-calculations"],
  relatedTools: ["gross-margin-markup-calculator", "unit-price-calculator"],
  icon: "scale",
  tags: [
    "break-even point",
    "breakeven analysis",
    "break even sales",
    "fixed costs",
    "variable cost",
    "contribution margin",
    "sales volume",
    "profit",
  ],
})
