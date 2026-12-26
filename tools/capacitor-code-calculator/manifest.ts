import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "cpu",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "rc-time-constant-calculator",
    "555-timer-calculator",
    "smd-resistor-code-calculator",
    "rc-rlc-bode-plot",
  ],
  tags: [
    "capacitor code calculator",
    "ceramic capacitor markings",
    "film capacitor",
    "104 capacitor",
    "473J",
    "capacitance",
    "capacitor tolerance",
    "pF nF µF",
    "three digit code",
  ],
})
