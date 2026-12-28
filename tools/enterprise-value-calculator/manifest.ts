import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "building-2",
  tags: [
    "enterprise value",
    "EV/EBITDA",
    "valuation multiple",
    "market capitalization",
    "net debt",
    "equity value",
    "minority interest",
    "preferred stock",
  ],
  relatedTools: [
    "ebitda-calculator",
    "pe-ratio-calculator",
    "free-cash-flow-calculator",
    "wacc-calculator",
  ],
})
