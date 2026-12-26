import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "cpu",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "resistor-color-code-calculator",
    "ohms-law-calculator",
    "voltage-divider-calculator",
    "led-resistor-calculator",
  ],
  tags: [
    "SMD resistor",
    "chip resistor",
    "surface mount",
    "EIA-96",
    "resistor marking",
    "3 digit",
    "4 digit",
    "resistance",
    "ohms",
  ],
})
