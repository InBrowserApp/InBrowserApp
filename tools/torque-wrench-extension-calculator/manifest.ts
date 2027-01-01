import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "wrench",
  tags: [
    "torque wrench extension calculator",
    "crowfoot torque calculator",
    "crow's foot adapter",
    "offset wrench",
    "torque correction factor",
    "torque wrench setting",
  ],
  relatedTools: [
    "torque-calculator",
    "force-calculator",
    "gear-ratio-calculator",
  ],
})
