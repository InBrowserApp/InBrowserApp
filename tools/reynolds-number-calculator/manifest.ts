import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "wind",
  relatedTools: [
    "pipe-flow-rate-calculator",
    "duct-velocity-calculator",
    "density-calculator",
    "unit-converter",
  ],
  tags: [
    "Reynolds number",
    "pipe flow",
    "laminar flow",
    "turbulent flow",
    "transitional flow",
    "kinematic viscosity",
    "dynamic viscosity",
    "fluid mechanics",
  ],
})
