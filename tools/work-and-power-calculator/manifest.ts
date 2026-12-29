import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "axis-3d",
  relatedTools: [
    "force-calculator",
    "kinetic-energy-calculator",
    "torque-calculator",
    "unit-converter",
  ],
  tags: [
    "work calculator",
    "mechanical work",
    "work done by a force",
    "average power",
    "force and displacement",
    "angle",
    "joules",
    "watts",
    "physics",
  ],
})
