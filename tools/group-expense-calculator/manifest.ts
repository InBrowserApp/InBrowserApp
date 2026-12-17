import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "users-round",
  relatedTools: [
    "bill-splitter",
    "tip-calculator",
    "monthly-budget-calculator",
    "fuel-cost-calculator",
  ],
  tags: [
    "group expense calculator",
    "shared expense splitter",
    "who owes whom",
    "split trip expenses",
    "settle up",
    "split costs",
    "group reimbursement",
    "multiple payers",
  ],
})
