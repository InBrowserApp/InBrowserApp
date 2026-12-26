import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "receipt-text",
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "hourly-to-salary-calculator",
    "work-hours-calculator",
    "invoice-receipt-generator",
    "monthly-budget-calculator",
  ],
  tags: [
    "freelance rate calculator",
    "hourly rate",
    "billable hours",
    "project quote",
    "consulting fees",
    "contractor",
    "take-home pay",
    "self-employed",
  ],
})
