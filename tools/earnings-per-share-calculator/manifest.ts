import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-candlestick",
  tags: [
    "earnings per share",
    "EPS calculator",
    "basic EPS",
    "net income",
    "preferred dividends",
    "weighted average shares",
    "loss per share",
  ],
  relatedTools: [
    "pe-ratio-calculator",
    "dividend-payout-ratio-calculator",
    "price-to-book-ratio-calculator",
    "roe-roa-calculator",
  ],
})
