import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "scale",
  relatedTools: [
    "cash-conversion-cycle-calculator",
    "inventory-turnover-calculator",
    "cash-runway-calculator",
    "dscr-calculator",
  ],
  tags: [
    "current ratio",
    "quick ratio",
    "acid-test ratio",
    "liquidity ratios",
    "net working capital",
    "balance sheet",
    "current assets",
    "current liabilities",
  ],
})
