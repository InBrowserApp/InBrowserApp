import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["science"],
  icon: "zap",
  relatedTools: ["rc-rlc-bode-plot"],
  tags: [
    "DC circuit",
    "Ohm's law",
    "series",
    "parallel",
    "voltage drop",
    "resistance",
    "power",
  ],
  relatedGroups: ["analog-circuits"],
})
