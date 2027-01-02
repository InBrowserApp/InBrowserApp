import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "droplets",
  tags: [
    "sweat rate calculator",
    "sweat loss",
    "sweat test",
    "exercise",
    "running",
    "cycling",
    "fluid intake",
  ],
  relatedTools: [
    "running-pace-calculator",
    "cycling-power-calculator",
    "triathlon-time-calculator",
  ],
})
