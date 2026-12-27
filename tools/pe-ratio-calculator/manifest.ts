import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-candlestick",
  tags: [
    "P/E ratio",
    "PE ratio",
    "price to earnings ratio",
    "earnings per share",
    "EPS",
    "earnings yield",
    "forward PE",
    "trailing PE",
    "stock valuation",
  ],
  relatedTools: [
    "dividend-yield-calculator",
    "stock-profit-calculator",
    "roe-roa-calculator",
    "debt-to-equity-ratio-calculator",
  ],
})
