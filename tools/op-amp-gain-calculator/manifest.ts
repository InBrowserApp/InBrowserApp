import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["science"],
  icon: "calculator",
  tags: [
    "op amp",
    "operational amplifier",
    "inverting amplifier",
    "non-inverting amplifier",
    "voltage follower",
    "feedback resistor",
    "output clipping",
  ],
  relatedGroups: ["analog-circuits"],
})
