import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "droplets",
  relatedTools: [
    "tank-volume-calculator",
    "area-calculator",
    "roof-pitch-calculator",
    "unit-converter",
  ],
  tags: [
    "rainwater harvesting",
    "roof runoff",
    "rain barrel",
    "rainwater collection",
    "rainfall volume",
    "catchment area",
    "cistern",
    "water storage",
  ],
})
