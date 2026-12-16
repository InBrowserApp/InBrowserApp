import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "badge-percent",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "compound-interest-calculator",
    "loan-amortization-calculator",
    "savings-goal-calculator",
  ],
  tags: [
    "simple interest",
    "interest calculator",
    "principal",
    "annual interest rate",
    "daily interest",
    "maturity amount",
    "I = Prt",
  ],
})
