import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-no-axes-column-increasing",
  tags: [
    "ROE",
    "ROA",
    "return on equity",
    "return on assets",
    "equity multiplier",
    "profitability ratios",
    "financial leverage",
    "net income",
    "shareholders' equity",
    "average total assets",
  ],
  relatedTools: [
    "current-ratio-calculator",
    "inventory-turnover-calculator",
    "wacc-calculator",
    "roi-calculator",
  ],
})
