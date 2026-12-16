import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["interest-calculations"],
  icon: "building-2",
  relatedTools: [
    "loan-amortization-calculator",
    "loan-payoff-calculator",
    "savings-goal-calculator",
  ],
  tags: [
    "mortgage calculator",
    "monthly mortgage payment",
    "home loan",
    "down payment",
    "property tax",
    "mortgage insurance",
    "PMI",
    "HOA fees",
    "housing costs",
  ],
})
