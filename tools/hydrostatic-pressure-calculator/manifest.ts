import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "gauge",
  tags: [
    "hydrostatic pressure",
    "water pressure",
    "pressure at depth",
    "pressure head",
    "water column",
    "liquid level",
    "gauge pressure",
    "absolute pressure",
    "psi",
    "bar",
  ],
  relatedTools: [
    "tank-volume-calculator",
    "pipe-flow-rate-calculator",
    "water-boiling-point-calculator",
    "unit-converter",
  ],
})
