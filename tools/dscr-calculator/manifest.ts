import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  relatedTools: [
    "rental-yield-calculator",
    "mortgage-calculator",
    "loan-amortization-calculator",
    "debt-to-income-ratio-calculator",
  ],
  tags: [
    "DSCR calculator",
    "debt service coverage ratio",
    "net operating income",
    "NOI",
    "annual debt service",
    "commercial real estate",
    "rental property",
  ],
})
