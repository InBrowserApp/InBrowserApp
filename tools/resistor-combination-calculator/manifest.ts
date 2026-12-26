import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "cpu",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "dc-circuit-lab",
    "resistor-color-code-calculator",
    "smd-resistor-code-calculator",
    "voltage-divider-calculator",
  ],
  tags: [
    "resistor combination calculator",
    "standard resistor values",
    "series resistors",
    "parallel resistors",
    "nearest resistor",
    "E6",
    "E12",
    "E24",
    "E96",
    "ohms",
  ],
})
