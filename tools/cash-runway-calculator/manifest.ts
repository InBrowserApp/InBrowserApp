import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "trending-down",
  relatedTools: [
    "break-even-calculator",
    "monthly-budget-calculator",
    "savings-withdrawal-calculator",
  ],
  tags: [
    "cash runway",
    "startup runway",
    "burn rate",
    "net burn",
    "cash flow",
    "monthly spending",
    "startup finance",
  ],
})
