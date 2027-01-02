import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "cpu",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "ohms-law-calculator",
    "led-resistor-calculator",
    "dc-voltage-drop-calculator",
  ],
  tags: [
    "heat sink calculator",
    "heatsink sizing",
    "thermal resistance",
    "junction temperature",
    "power dissipation",
    "thermal interface",
    "RθSA",
    "electronics",
  ],
})
