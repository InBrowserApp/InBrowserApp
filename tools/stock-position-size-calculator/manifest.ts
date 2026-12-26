import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-candlestick",
  relatedTools: [
    "stock-profit-calculator",
    "roi-calculator",
    "weighted-average-calculator",
  ],
  tags: [
    "stock position size calculator",
    "position sizing",
    "share quantity",
    "risk per trade",
    "stop loss calculator",
    "risk per share",
    "trading capital",
  ],
})
