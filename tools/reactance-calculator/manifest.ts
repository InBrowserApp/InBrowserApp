import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "activity",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "capacitor-code-calculator",
    "rc-rlc-bode-plot",
    "rc-time-constant-calculator",
    "ohms-law-calculator",
  ],
  tags: [
    "capacitive reactance",
    "inductive reactance",
    "capacitor impedance",
    "inductor impedance",
    "XC",
    "XL",
    "frequency",
    "AC circuits",
  ],
})
