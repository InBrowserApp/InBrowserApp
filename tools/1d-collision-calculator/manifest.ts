import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "arrow-left-right",
  tags: [
    "1D collision",
    "elastic collision",
    "inelastic collision",
    "coefficient of restitution",
    "conservation of momentum",
    "final velocity",
    "kinetic energy loss",
  ],
  relatedTools: [
    "impulse-and-momentum-calculator",
    "kinetic-energy-calculator",
    "force-calculator",
  ],
})
