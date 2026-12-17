import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "piggy-bank",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "monthly-budget-calculator",
    "savings-goal-calculator",
    "compound-interest-calculator",
    "net-worth-calculator",
  ],
  tags: [
    "retirement calculator",
    "retirement savings",
    "retirement income",
    "pension",
    "monthly savings",
    "retirement planning",
    "real return",
    "withdrawals",
    "savings shortfall",
  ],
})
