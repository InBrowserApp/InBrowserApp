import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedTools: ["sales-tax-calculator", "percentage-change-calculator"],
  icon: "credit-card",
  tags: [
    "bill splitter",
    "split bill",
    "split expenses",
    "group expenses",
    "equal split",
    "fixed amounts",
    "proportional split",
    "calculator",
    "AA",
  ],
})
