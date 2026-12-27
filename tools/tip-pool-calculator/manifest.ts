import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "coins",
  relatedTools: [
    "work-hours-calculator",
    "tip-calculator",
    "bill-splitter",
    "group-expense-calculator",
  ],
  tags: [
    "tip pooling",
    "tip sharing",
    "tip distribution",
    "split tips by hours",
    "tip points",
    "restaurant tips",
    "tip jar",
    "staff gratuities",
  ],
})
