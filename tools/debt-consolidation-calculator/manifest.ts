import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "scale",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "debt-payoff-calculator",
    "balance-transfer-calculator",
    "loan-comparison-calculator",
    "refinance-calculator",
  ],
  tags: [
    "debt consolidation calculator",
    "consolidation loan",
    "combine debts",
    "credit card consolidation",
    "monthly payment",
    "debt payoff",
    "interest savings",
    "origination fees",
  ],
})
