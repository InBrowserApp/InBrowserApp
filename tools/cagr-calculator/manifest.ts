import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "percentage-change-calculator",
    "compound-interest-calculator",
  ],
  icon: "chart-no-axes-column-increasing",
  tags: [
    "CAGR",
    "compound annual growth rate",
    "annualized return",
    "annualised growth",
    "revenue growth",
    "yearly growth",
    "total return",
  ],
})
