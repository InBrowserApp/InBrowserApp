import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "credit-card",
  tags: [
    "credit utilization ratio",
    "credit card utilization",
    "credit utilisation",
    "revolving credit",
    "balance to limit ratio",
    "credit limit",
    "pay down balance",
  ],
  relatedTools: [
    "credit-card-minimum-payment-calculator",
    "debt-payoff-calculator",
    "balance-transfer-calculator",
    "debt-to-income-ratio-calculator",
  ],
})
