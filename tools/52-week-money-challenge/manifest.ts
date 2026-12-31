import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["document", "pdf"],
  icon: "piggy-bank",
  tags: [
    "52 week money challenge",
    "52 week savings challenge",
    "printable savings tracker",
    "reverse savings challenge",
    "weekly savings chart",
    "1378 savings plan",
    "savings challenge PDF",
  ],
  relatedTools: [
    "savings-goal-calculator",
    "time-to-save-calculator",
    "monthly-budget-calculator",
    "printable-expense-tracker",
  ],
})
