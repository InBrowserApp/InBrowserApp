import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "zap",
  tags: [
    "LED resistor calculator",
    "series resistor",
    "current limiting resistor",
    "forward voltage",
    "E24",
    "LED current",
    "resistor power",
    "indicator LED",
    "electronics",
  ],
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "resistor-color-code-calculator",
    "ohms-law-calculator",
    "dc-circuit-lab",
  ],
})
