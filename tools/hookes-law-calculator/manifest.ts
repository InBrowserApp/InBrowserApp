import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "ruler",
  relatedTools: [
    "force-calculator",
    "kinetic-energy-calculator",
    "unit-converter",
  ],
  tags: [
    "Hooke's law",
    "spring constant",
    "spring rate",
    "spring force",
    "deflection",
    "elastic potential energy",
    "stiffness",
    "compression",
    "extension",
    "F = kx",
  ],
})
