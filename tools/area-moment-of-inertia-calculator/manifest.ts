import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "ruler",
  tags: [
    "area moment of inertia",
    "second moment of area",
    "elastic section modulus",
    "beam cross section",
    "rectangular tube",
    "I-beam",
    "Ix",
    "Iy",
  ],
  relatedTools: [
    "beam-reaction-calculator",
    "area-calculator",
    "center-of-mass-calculator",
    "unit-converter",
  ],
})
