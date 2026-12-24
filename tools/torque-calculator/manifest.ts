import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "wrench",
  tags: [
    "torque calculator",
    "moment of force",
    "lever arm",
    "moment arm",
    "wrench",
    "newton meters",
    "foot pounds",
    "force angle",
  ],
  relatedTools: [
    "force-calculator",
    "gear-ratio-calculator",
    "vector-calculator",
  ],
})
