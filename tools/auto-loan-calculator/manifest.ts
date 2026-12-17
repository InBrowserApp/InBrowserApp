import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "car",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "loan-amortization-calculator",
    "loan-payoff-calculator",
    "fuel-cost-calculator",
    "monthly-budget-calculator",
  ],
  tags: [
    "auto loan calculator",
    "car payment calculator",
    "car finance",
    "trade-in value",
    "negative equity",
    "monthly car payment",
    "down payment",
  ],
})
