import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "receipt-text",
  relatedTools: [
    "bill-splitter",
    "rent-split-calculator",
    "prorated-rent-calculator",
    "electricity-cost-calculator",
  ],
  tags: [
    "utility bill splitter",
    "split utilities by days",
    "roommate bills",
    "electricity bill",
    "water bill",
    "prorate utilities",
    "move in",
    "move out",
  ],
})
