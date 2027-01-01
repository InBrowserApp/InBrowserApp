import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "credit-card",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "credit-card-minimum-payment-calculator",
    "balance-transfer-calculator",
    "debt-payoff-calculator",
    "simple-interest-calculator",
  ],
  tags: [
    "credit card interest calculator",
    "average daily balance",
    "APR",
    "finance charge",
    "billing cycle",
    "daily periodic rate",
  ],
})
