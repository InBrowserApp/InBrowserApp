import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "banknote",
  relatedTools: [
    "work-hours-calculator",
    "percentage-change-calculator",
    "savings-goal-calculator",
  ],
  tags: [
    "hourly to salary",
    "salary to hourly",
    "wage",
    "gross pay",
    "annual income",
    "biweekly",
    "semimonthly",
    "paycheck",
    "part time",
  ],
})
