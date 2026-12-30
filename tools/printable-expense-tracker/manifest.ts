import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["finance", "pdf"],
  icon: "receipt-text",
  tags: [
    "printable expense tracker",
    "spending log",
    "daily expense sheet",
    "expense tracker PDF",
    "purchase log",
    "travel expenses",
    "budget planner",
  ],
  relatedTools: [
    "monthly-budget-calculator",
    "group-expense-calculator",
    "printable-mileage-log",
    "cash-counter",
  ],
})
