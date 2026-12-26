import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-pie",
  relatedTools: [
    "stock-profit-calculator",
    "net-worth-calculator",
    "expense-ratio-calculator",
    "weighted-average-calculator",
  ],
  tags: [
    "portfolio rebalancing calculator",
    "asset allocation",
    "portfolio weights",
    "ETF",
    "investments",
    "target allocation",
    "cash contribution",
  ],
})
