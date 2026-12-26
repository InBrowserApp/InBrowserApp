import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-pie",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "npv-calculator",
    "irr-calculator",
    "bond-yield-calculator",
    "payback-period-calculator",
  ],
  tags: [
    "WACC calculator",
    "weighted average cost of capital",
    "cost of equity",
    "after-tax cost of debt",
    "capital structure",
    "discount rate",
    "DCF",
    "corporate finance",
  ],
})
