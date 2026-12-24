import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "retirement-calculator",
    "monthly-budget-calculator",
    "compound-interest-calculator",
    "savings-goal-calculator",
  ],
  icon: "banknote",
  tags: [
    "savings withdrawal calculator",
    "how long will my savings last",
    "monthly withdrawals",
    "drawdown",
    "retirement income",
    "emergency fund",
    "savings depletion",
  ],
})
