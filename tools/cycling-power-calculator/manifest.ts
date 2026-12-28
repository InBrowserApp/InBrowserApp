import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["science"],
  icon: "bike",
  tags: [
    "cycling power",
    "cycling wattage",
    "bike speed",
    "watts to speed",
    "headwind",
    "climbing",
    "road gradient",
    "CdA",
    "rolling resistance",
  ],
  relatedTools: [
    "watts-per-kg-calculator",
    "cycling-power-zone-calculator",
    "bike-gear-calculator",
    "cycling-tss-calculator",
  ],
})
