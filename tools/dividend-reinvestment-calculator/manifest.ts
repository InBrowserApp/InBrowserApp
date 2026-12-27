import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  relatedTools: [
    "dividend-yield-calculator",
    "stock-profit-calculator",
    "compound-interest-calculator",
  ],
  tags: [
    "dividend reinvestment",
    "DRIP calculator",
    "dividend growth",
    "dividend income",
    "fractional shares",
    "stock dividends",
  ],
})
