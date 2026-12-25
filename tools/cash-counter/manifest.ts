import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "coins",
  tags: [
    "cash counter",
    "money counter",
    "cash counting calculator",
    "cash drawer",
    "denomination calculator",
    "banknotes",
    "coins",
    "cash register",
  ],
  relatedTools: [
    "tally-counter",
    "monthly-budget-calculator",
    "bill-splitter",
    "invoice-receipt-generator",
  ],
})
