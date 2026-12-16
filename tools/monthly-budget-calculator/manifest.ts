import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "receipt-text",
  relatedTools: [
    "savings-goal-calculator",
    "hourly-to-salary-calculator",
    "loan-payoff-calculator",
    "mortgage-calculator",
  ],
  tags: [
    "monthly budget calculator",
    "budget planner",
    "household budget",
    "personal finance",
    "monthly expenses",
    "income and expenses",
    "budget shortfall",
    "take-home pay",
  ],
})
