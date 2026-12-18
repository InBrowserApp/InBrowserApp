import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "trending-down",
  relatedTools: [
    "break-even-calculator",
    "npv-calculator",
    "net-worth-calculator",
  ],
  tags: [
    "depreciation calculator",
    "fixed assets",
    "straight-line depreciation",
    "double declining balance",
    "sum of years digits",
    "depreciation schedule",
    "salvage value",
    "book value",
  ],
})
