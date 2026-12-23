import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "scale",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "loan-comparison-calculator",
    "loan-amortization-calculator",
    "loan-payoff-calculator",
    "mortgage-calculator",
  ],
  tags: [
    "refinance calculator",
    "mortgage refinance",
    "refinancing",
    "closing costs",
    "break even",
    "interest savings",
    "loan balance",
  ],
})
