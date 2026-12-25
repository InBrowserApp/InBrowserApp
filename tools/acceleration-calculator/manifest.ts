import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "gauge",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "speed-distance-time-calculator",
    "force-calculator",
    "projectile-motion-calculator",
  ],
  tags: [
    "average acceleration",
    "deceleration",
    "velocity",
    "elapsed time",
    "displacement",
    "kinematics",
    "g-force",
    "braking",
    "0 to 60",
  ],
})
