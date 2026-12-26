import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-candlestick",
  relatedTools: [
    "stock-profit-calculator",
    "stock-position-size-calculator",
    "roi-calculator",
  ],
  tags: [
    "options profit calculator",
    "call option",
    "put option",
    "options payoff diagram",
    "break-even price",
    "short call",
    "long put",
    "expiration profit and loss",
  ],
})
