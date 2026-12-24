import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "car",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "fuel-economy-calculator",
    "speed-distance-time-calculator",
    "unit-converter",
    "circle-calculator",
  ],
  tags: [
    "tire size calculator",
    "tyre size comparison",
    "speedometer error",
    "tire diameter",
    "rolling circumference",
    "wheel size",
    "sidewall height",
  ],
})
