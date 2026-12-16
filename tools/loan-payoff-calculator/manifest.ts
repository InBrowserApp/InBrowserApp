import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  relatedGroups: ["interest-calculations"],
  relatedTools: ["loan-amortization-calculator", "savings-goal-calculator"],
  icon: "landmark",
  tags: [
    "loan payoff",
    "early repayment",
    "extra monthly payment",
    "debt payoff",
    "loan repayment",
    "interest savings",
    "overpayment",
    "remaining loan term",
  ],
})
