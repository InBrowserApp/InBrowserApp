import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["time"],
  icon: "banknote",
  tags: [
    "prorated salary calculator",
    "pro rata salary",
    "partial month salary",
    "incomplete month",
    "unpaid leave",
    "gross pay",
    "first paycheck",
    "final paycheck",
  ],
  relatedTools: [
    "hourly-to-salary-calculator",
    "business-days-calculator",
    "work-hours-calculator",
    "pto-accrual-calculator",
  ],
})
