import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "credit-card",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "loan-payoff-calculator",
    "debt-payoff-calculator",
    "monthly-budget-calculator",
  ],
  tags: [
    "credit card payoff",
    "minimum payment calculator",
    "minimum due",
    "credit card interest",
    "APR",
    "repayment time",
    "interest savings",
  ],
})
