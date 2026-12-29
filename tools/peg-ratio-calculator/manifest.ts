import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-no-axes-column-increasing",
  tags: [
    "PEG ratio",
    "price earnings to growth",
    "P/E ratio",
    "earnings growth",
    "EPS growth",
    "stock valuation",
  ],
  relatedTools: [
    "pe-ratio-calculator",
    "earnings-per-share-calculator",
    "cagr-calculator",
    "price-to-book-ratio-calculator",
  ],
})
