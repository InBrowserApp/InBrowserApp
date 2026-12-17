import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-candlestick",
  relatedTools: [
    "weighted-average-calculator",
    "cagr-calculator",
    "net-worth-calculator",
  ],
  tags: [
    "stock profit calculator",
    "stock return",
    "stock gain or loss",
    "stock average calculator",
    "average cost per share",
    "trading fees",
    "break-even share price",
    "ROI",
    "fractional shares",
  ],
})
