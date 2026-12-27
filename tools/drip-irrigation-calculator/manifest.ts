import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "sprout",
  relatedTools: [
    "sprinkler-run-time-calculator",
    "rainwater-collection-calculator",
    "pipe-flow-rate-calculator",
    "timer",
  ],
  tags: [
    "drip irrigation",
    "dripper",
    "emitter flow rate",
    "watering time",
    "zone flow",
    "GPH",
    "drip irrigation run time",
  ],
})
