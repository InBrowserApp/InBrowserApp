import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "credit-card",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "credit-card-minimum-payment-calculator",
    "debt-payoff-calculator",
    "loan-payoff-calculator",
    "monthly-budget-calculator",
  ],
  tags: [
    "balance transfer calculator",
    "credit card balance transfer",
    "0% APR",
    "introductory rate",
    "transfer fee",
    "interest savings",
    "credit card payoff",
  ],
})
