import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "radio",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "reactance-calculator",
    "rc-rlc-bode-plot",
    "capacitor-code-calculator",
    "series-parallel-capacitor-calculator",
  ],
  tags: [
    "LC resonance",
    "resonant frequency",
    "LC tank circuit",
    "tuned circuit",
    "inductance",
    "capacitance",
    "component tolerance",
  ],
})
