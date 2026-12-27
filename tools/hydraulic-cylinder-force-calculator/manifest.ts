import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "cylinder",
  tags: [
    "hydraulic cylinder force",
    "hydraulic ram",
    "piston area",
    "bore diameter",
    "rod diameter",
    "extension force",
    "retraction force",
    "push pull",
    "psi",
    "bar",
    "kN",
    "lbf",
  ],
  relatedTools: [
    "force-calculator",
    "hydrostatic-pressure-calculator",
    "pipe-flow-rate-calculator",
    "unit-converter",
  ],
})
