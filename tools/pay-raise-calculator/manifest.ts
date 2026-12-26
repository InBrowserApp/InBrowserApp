import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "banknote",
  relatedTools: [
    "hourly-to-salary-calculator",
    "percentage-change-calculator",
    "overtime-pay-calculator",
    "monthly-budget-calculator",
  ],
  tags: [
    "pay raise",
    "salary increase",
    "raise percentage",
    "wage increase",
    "pay rise",
    "hourly rate",
    "gross pay",
  ],
})
