import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "chart-spline",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "rc-rlc-bode-plot",
    "voltage-divider-calculator",
    "ohms-law-calculator",
  ],
  tags: [
    "RC time constant",
    "capacitor charging time",
    "capacitor discharge",
    "capacitor voltage",
    "resistance",
    "capacitance",
    "RC circuit",
    "exponential decay",
  ],
})
