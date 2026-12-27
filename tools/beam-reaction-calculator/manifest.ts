import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "scale",
  tags: [
    "beam reaction calculator",
    "support reactions",
    "simply supported beam",
    "point loads",
    "uniformly distributed load",
    "UDL",
    "pin and roller",
    "static equilibrium",
    "moment balance",
  ],
  relatedTools: [
    "torque-calculator",
    "center-of-mass-calculator",
    "force-calculator",
    "unit-converter",
  ],
})
