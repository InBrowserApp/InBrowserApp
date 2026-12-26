import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "goal",
  relatedTools: [
    "retirement-calculator",
    "monthly-budget-calculator",
    "savings-withdrawal-calculator",
    "compound-interest-calculator",
  ],
  tags: [
    "FIRE number",
    "financial independence",
    "retire early",
    "early retirement",
    "withdrawal rate",
    "4% rule",
    "time to retirement",
  ],
})
