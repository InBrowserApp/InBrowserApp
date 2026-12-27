import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["finance"],
  icon: "calendar-days",
  relatedTools: [
    "monthly-budget-calculator",
    "hourly-to-salary-calculator",
    "business-days-calculator",
    "ics-calendar-viewer",
  ],
  tags: [
    "payday calendar",
    "paycheck calendar",
    "payroll calendar",
    "biweekly pay schedule",
    "fortnightly pay",
    "three paycheck months",
    "weekly pay dates",
    "semimonthly pay",
    "salary dates",
    "27 pay periods",
  ],
})
