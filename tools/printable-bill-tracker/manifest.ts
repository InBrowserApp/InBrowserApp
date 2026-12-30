import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["finance", "pdf"],
  icon: "receipt-text",
  tags: [
    "printable bill tracker",
    "bill payment checklist",
    "monthly bills",
    "yearly bill organizer",
    "recurring payments",
    "due dates",
    "PDF",
  ],
  relatedTools: [
    "monthly-budget-calculator",
    "printable-expense-tracker",
    "payday-calendar-generator",
    "printable-yearly-calendar",
  ],
})
