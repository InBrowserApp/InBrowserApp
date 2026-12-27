import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "banknote",
  tags: [
    "free cash flow",
    "FCF",
    "operating cash flow",
    "capital expenditures",
    "CapEx",
    "FCF margin",
    "FCF yield",
    "cash flow statement",
  ],
  relatedTools: [
    "pe-ratio-calculator",
    "dividend-yield-calculator",
    "cash-conversion-cycle-calculator",
    "debt-to-equity-ratio-calculator",
  ],
})
