import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "scale",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "loan-amortization-calculator",
    "loan-payoff-calculator",
    "auto-loan-calculator",
    "monthly-budget-calculator",
  ],
  tags: [
    "loan comparison calculator",
    "compare two loans",
    "loan offers",
    "monthly payment",
    "upfront fees",
    "origination fee",
    "fixed rate loan",
    "borrowing cost",
    "total interest",
  ],
})
