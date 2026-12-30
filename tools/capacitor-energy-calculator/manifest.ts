import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "zap",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "series-parallel-capacitor-calculator",
    "capacitor-code-calculator",
    "rc-time-constant-calculator",
  ],
  tags: [
    "capacitor energy",
    "stored energy",
    "capacitor charge",
    "capacitance",
    "farads",
    "joules",
    "coulombs",
    "supercapacitor",
    "watt-hours",
  ],
})
