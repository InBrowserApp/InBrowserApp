import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  tags: [
    "P/B ratio",
    "PB ratio",
    "price to book value",
    "book value per share",
    "BVPS",
    "common equity",
    "market to book ratio",
    "stock valuation",
  ],
  relatedTools: [
    "pe-ratio-calculator",
    "roe-roa-calculator",
    "debt-to-equity-ratio-calculator",
    "dividend-yield-calculator",
  ],
})
