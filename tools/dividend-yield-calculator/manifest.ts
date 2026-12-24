import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "coins",
  relatedTools: [
    "stock-profit-calculator",
    "compound-interest-calculator",
    "cagr-calculator",
  ],
  tags: [
    "dividend yield",
    "dividend calculator",
    "dividend income",
    "stock dividends",
    "dividend per share",
    "quarterly dividend",
    "withholding tax",
  ],
})
