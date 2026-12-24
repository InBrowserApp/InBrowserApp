import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "piggy-bank",
  relatedTools: [
    "monthly-budget-calculator",
    "savings-goal-calculator",
    "net-worth-calculator",
  ],
  tags: [
    "emergency fund calculator",
    "emergency savings",
    "rainy day fund",
    "essential expenses",
    "months of expenses",
    "cash reserve",
    "savings gap",
  ],
})
