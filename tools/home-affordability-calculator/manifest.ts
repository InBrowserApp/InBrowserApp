import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "house",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "mortgage-calculator",
    "debt-to-income-ratio-calculator",
    "monthly-budget-calculator",
    "savings-goal-calculator",
  ],
  tags: [
    "home affordability calculator",
    "how much house can I afford",
    "house price",
    "monthly budget",
    "mortgage affordability",
    "down payment",
    "home buying",
    "property tax",
  ],
})
