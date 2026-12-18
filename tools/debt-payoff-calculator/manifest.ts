import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "loan-payoff-calculator",
    "monthly-budget-calculator",
    "debt-to-income-ratio-calculator",
  ],
  tags: [
    "debt snowball",
    "debt avalanche",
    "debt payoff calculator",
    "credit card payoff",
    "multiple debts",
    "repayment plan",
    "interest savings",
    "minimum payment",
  ],
})
