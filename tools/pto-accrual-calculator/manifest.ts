import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["time-calculations"],
  relatedTools: [
    "business-days-calculator",
    "work-hours-calculator",
    "time-adder",
  ],
  tags: [
    "PTO accrual calculator",
    "PTO balance",
    "paid time off",
    "annual leave",
    "vacation hours",
    "vacation days",
    "pay period",
  ],
})
