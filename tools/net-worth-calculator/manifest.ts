import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "scale",
  relatedTools: [
    "monthly-budget-calculator",
    "loan-payoff-calculator",
    "savings-goal-calculator",
    "mortgage-calculator",
  ],
  tags: [
    "net worth calculator",
    "personal net worth",
    "household net worth",
    "assets and liabilities",
    "personal balance sheet",
    "total debt",
    "negative net worth",
  ],
})
