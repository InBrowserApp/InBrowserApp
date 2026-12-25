import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "calendar-days",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "irr-calculator",
    "cagr-calculator",
    "npv-calculator",
    "payback-period-calculator",
  ],
  tags: [
    "XIRR calculator",
    "irregular cash flows",
    "money-weighted return",
    "annualized investment return",
    "extended internal rate of return",
    "Excel XIRR",
  ],
})
