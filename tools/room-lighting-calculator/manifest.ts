import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "sun",
  tags: [
    "room lighting calculator",
    "lumens per square foot",
    "lux to lumens",
    "lumens to lux",
    "foot-candles",
    "light fixtures",
    "illuminance",
    "LED lighting",
  ],
  relatedTools: [
    "area-calculator",
    "room-layout-planner",
    "electricity-cost-calculator",
  ],
})
