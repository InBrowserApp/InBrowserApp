import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "chart-spline",
  tags: [
    "projectile motion calculator",
    "trajectory",
    "horizontal range",
    "time of flight",
    "maximum height",
    "launch angle",
    "kinematics",
    "physics",
  ],
  relatedTools: [
    "kinetic-energy-calculator",
    "force-calculator",
    "speed-distance-time-calculator",
    "unit-circle",
  ],
})
