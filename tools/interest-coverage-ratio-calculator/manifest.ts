import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "scale",
  tags: [
    "interest coverage ratio",
    "times interest earned",
    "EBIT",
    "interest expense",
    "ICR",
    "TIE ratio",
    "solvency",
  ],
  relatedTools: [
    "ebitda-calculator",
    "debt-to-equity-ratio-calculator",
    "dscr-calculator",
    "current-ratio-calculator",
  ],
})
