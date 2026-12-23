import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "calendar-days",
  tags: [
    "prorated rent",
    "pro rata rent",
    "partial month",
    "daily rent",
    "move in",
    "move out",
    "rent calculator",
  ],
  relatedTools: [
    "date-age-calculator",
    "monthly-budget-calculator",
    "bill-splitter",
    "rental-yield-calculator",
  ],
})
