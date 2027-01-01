import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "xirr-calculator",
    "cagr-calculator",
    "roi-calculator",
    "irr-calculator",
  ],
  tags: [
    "time-weighted return calculator",
    "TWR",
    "TWRR",
    "portfolio performance",
    "geometric linking",
    "investment return",
    "cash flows",
  ],
})
