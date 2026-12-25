import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "coins",
  tags: [
    "inflation calculator",
    "purchasing power",
    "CPI",
    "consumer price index",
    "cost of living",
    "future prices",
    "deflation",
    "inflation adjustment",
  ],
  relatedTools: [
    "monthly-budget-calculator",
    "retirement-calculator",
    "compound-interest-calculator",
    "cagr-calculator",
  ],
})
