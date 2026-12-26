import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "house",
  tags: [
    "rent affordability calculator",
    "how much rent can I afford",
    "rental budget",
    "rent to income ratio",
    "utilities",
    "take-home pay",
    "30% rule",
  ],
  relatedTools: [
    "monthly-budget-calculator",
    "prorated-rent-calculator",
    "debt-to-income-ratio-calculator",
    "home-affordability-calculator",
  ],
})
