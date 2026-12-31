import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["time"],
  icon: "calendar-clock",
  tags: [
    "how long to save",
    "savings timeline",
    "savings target date",
    "time to save money",
    "weekly savings",
    "biweekly deposits",
    "monthly savings",
    "savings interest",
  ],
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "savings-goal-calculator",
    "compound-interest-calculator",
    "monthly-budget-calculator",
    "emergency-fund-calculator",
  ],
})
