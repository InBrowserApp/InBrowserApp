import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "cpu",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "resistor-combination-calculator",
    "heat-sink-calculator",
    "voltage-divider-calculator",
  ],
  tags: [
    "LM317 calculator",
    "LM317 resistor calculator",
    "adjustable voltage regulator",
    "feedback resistor",
    "output voltage",
    "E24",
    "Iadj",
    "electronics",
  ],
})
