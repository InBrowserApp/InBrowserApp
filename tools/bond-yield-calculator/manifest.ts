import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "irr-calculator",
    "npv-calculator",
    "dividend-yield-calculator",
    "apy-calculator",
  ],
  tags: [
    "bond calculator",
    "yield to maturity",
    "YTM",
    "bond yield",
    "current yield",
    "coupon rate",
    "fixed income",
    "zero coupon",
  ],
})
