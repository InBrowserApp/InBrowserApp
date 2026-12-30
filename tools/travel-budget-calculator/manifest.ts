import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "map",
  tags: [
    "travel budget calculator",
    "trip cost calculator",
    "vacation budget",
    "holiday budget",
    "trip expenses",
    "daily travel costs",
    "cost per person",
    "group travel",
  ],
  relatedTools: [
    "fuel-cost-calculator",
    "group-expense-calculator",
    "savings-goal-calculator",
    "monthly-budget-calculator",
  ],
})
