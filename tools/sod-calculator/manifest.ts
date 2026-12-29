import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "layers",
  tags: [
    "sod calculator",
    "turf calculator",
    "lawn area",
    "rolls of turf",
    "pallets of sod",
    "sod cost",
  ],
  relatedTools: [
    "grass-seed-calculator",
    "area-calculator",
    "soil-calculator",
    "sprinkler-run-time-calculator",
  ],
})
