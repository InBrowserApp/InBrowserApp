import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "timer",
  tags: [
    "free fall",
    "gravity",
    "fall time",
    "drop height",
    "impact speed",
    "falling object",
    "kinematics",
  ],
  relatedTools: [
    "projectile-motion-calculator",
    "acceleration-calculator",
    "kinetic-energy-calculator",
    "speed-distance-time-calculator",
  ],
})
