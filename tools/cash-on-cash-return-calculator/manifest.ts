import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "house",
  relatedTools: [
    "rental-yield-calculator",
    "dscr-calculator",
    "mortgage-calculator",
    "roi-calculator",
  ],
  tags: [
    "cash on cash return",
    "CoC return",
    "rental property",
    "cash flow",
    "real estate investment",
    "target rent",
    "cash invested",
  ],
})
