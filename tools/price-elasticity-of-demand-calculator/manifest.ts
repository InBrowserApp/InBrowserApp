import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  relatedGroups: ["pricing-calculations"],
  tags: [
    "price elasticity of demand",
    "PED",
    "midpoint method",
    "arc elasticity",
    "elastic demand",
    "inelastic demand",
    "microeconomics",
    "total revenue",
  ],
  relatedTools: [
    "percentage-change-calculator",
    "gross-margin-markup-calculator",
    "break-even-calculator",
    "discount-calculator",
  ],
})
