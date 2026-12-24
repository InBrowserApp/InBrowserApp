import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  tags: [
    "pipe flow rate calculator",
    "volumetric flow",
    "pipe velocity",
    "inside diameter",
    "water flow",
    "GPM",
    "liters per minute",
    "discharge",
    "cross section",
  ],
  relatedTools: [
    "pool-volume-calculator",
    "tank-volume-calculator",
    "unit-converter",
  ],
})
