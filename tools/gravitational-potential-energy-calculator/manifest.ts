import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "scale",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "kinetic-energy-calculator",
    "work-and-power-calculator",
    "free-fall-calculator",
    "gravitational-force-calculator",
  ],
  tags: [
    "gravitational potential energy",
    "mgh",
    "potential energy change",
    "vertical displacement",
    "joules",
    "lifting work",
    "mass",
    "physics",
  ],
})
