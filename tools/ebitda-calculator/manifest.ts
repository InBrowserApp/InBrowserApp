import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-no-axes-column-increasing",
  relatedTools: [
    "free-cash-flow-calculator",
    "gross-margin-markup-calculator",
    "depreciation-calculator",
    "pe-ratio-calculator",
  ],
  tags: [
    "EBITDA margin",
    "EBIT",
    "net income",
    "earnings before interest taxes depreciation and amortization",
    "profitability",
    "D&A",
    "income statement",
  ],
})
