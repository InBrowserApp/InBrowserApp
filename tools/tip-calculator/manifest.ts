import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "bill-splitter",
    "sales-tax-calculator",
    "percentage-calculator",
  ],
  icon: "receipt-text",
  tags: [
    "tip calculator",
    "gratuity",
    "restaurant tip",
    "tip percentage",
    "pre-tax tip",
    "split the bill",
    "restaurant bill",
  ],
})
