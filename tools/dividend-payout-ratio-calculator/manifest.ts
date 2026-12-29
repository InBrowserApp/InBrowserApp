import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "badge-percent",
  tags: [
    "dividend payout ratio",
    "DPR",
    "retention ratio",
    "plowback ratio",
    "earnings per share",
    "dividend cover",
    "dividends per share",
  ],
  relatedTools: [
    "dividend-yield-calculator",
    "pe-ratio-calculator",
    "dividend-reinvestment-calculator",
    "stock-profit-calculator",
  ],
})
