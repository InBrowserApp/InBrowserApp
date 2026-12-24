import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["time"],
  icon: "battery-medium",
  relatedTools: [
    "ohms-law-calculator",
    "electricity-cost-calculator",
    "ev-charging-time-calculator",
    "unit-converter",
  ],
  tags: [
    "battery runtime calculator",
    "battery life calculator",
    "battery backup time",
    "portable power station",
    "power bank",
    "mAh",
    "Ah",
    "Wh",
    "battery discharge time",
    "watts",
    "current draw",
  ],
})
