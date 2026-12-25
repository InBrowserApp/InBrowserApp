import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "zap",
  tags: [
    "voltage divider calculator",
    "potential divider",
    "resistor divider",
    "loaded voltage divider",
    "output voltage",
    "R1",
    "R2",
    "electronics",
  ],
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "ohms-law-calculator",
    "dc-circuit-lab",
    "resistor-color-code-calculator",
    "led-resistor-calculator",
  ],
})
