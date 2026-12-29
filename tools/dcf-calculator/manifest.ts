import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  tags: [
    "DCF calculator",
    "discounted cash flow",
    "FCFF",
    "terminal value",
    "intrinsic value",
    "stock valuation",
    "enterprise value",
  ],
  relatedTools: [
    "wacc-calculator",
    "enterprise-value-calculator",
    "npv-calculator",
    "gordon-growth-model-calculator",
  ],
})
