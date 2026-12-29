import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-no-axes-column-increasing",
  tags: [
    "return on invested capital",
    "ROIC calculator",
    "NOPAT",
    "EBIT",
    "average invested capital",
    "WACC spread",
    "capital efficiency",
  ],
  relatedTools: [
    "wacc-calculator",
    "roe-roa-calculator",
    "roi-calculator",
    "ebitda-calculator",
  ],
})
