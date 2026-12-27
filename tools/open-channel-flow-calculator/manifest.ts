import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "droplets",
  tags: [
    "open channel flow calculator",
    "Manning equation",
    "normal depth",
    "discharge",
    "ditch",
    "trapezoidal channel",
    "hydraulic radius",
    "wetted perimeter",
    "roughness",
  ],
  relatedTools: [
    "slope-calculator",
    "pipe-flow-rate-calculator",
    "unit-converter",
  ],
})
