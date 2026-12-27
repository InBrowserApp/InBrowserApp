import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "scale",
  tags: [
    "debt to equity ratio",
    "D/E",
    "debt equity calculator",
    "financial leverage",
    "gearing ratio",
    "total liabilities",
    "shareholders' equity",
    "balance sheet",
  ],
  relatedTools: [
    "current-ratio-calculator",
    "roe-roa-calculator",
    "dscr-calculator",
    "wacc-calculator",
  ],
})
