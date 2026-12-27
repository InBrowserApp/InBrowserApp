import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "cpu",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "capacitor-code-calculator",
    "rc-time-constant-calculator",
    "reactance-calculator",
    "rc-rlc-bode-plot",
  ],
  tags: [
    "capacitors in series",
    "parallel capacitor calculator",
    "equivalent capacitance",
    "total capacitance",
    "capacitor combination",
    "pF nF µF",
    "capacitor bank",
  ],
})
