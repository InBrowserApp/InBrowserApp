import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["developer"],
  icon: "zap",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "dc-circuit-lab",
    "electricity-cost-calculator",
    "rc-rlc-bode-plot",
  ],
  tags: [
    "ohms law",
    "ohm's law",
    "voltage",
    "current",
    "resistance",
    "power",
    "volts",
    "amps",
    "watts",
    "ohms",
    "electrical calculator",
    "DC circuit",
  ],
})
