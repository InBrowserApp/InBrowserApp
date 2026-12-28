import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  tags: [
    "Gordon growth model",
    "GGM",
    "dividend discount model",
    "DDM",
    "constant growth",
    "intrinsic value",
    "dividend growth",
    "stock valuation",
  ],
  relatedTools: [
    "dividend-yield-calculator",
    "dividend-reinvestment-calculator",
    "pe-ratio-calculator",
    "wacc-calculator",
  ],
})
