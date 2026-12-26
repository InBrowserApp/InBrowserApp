import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "sprout",
  tags: [
    "sprinkler run time",
    "lawn watering",
    "irrigation",
    "catch cup test",
    "catch can test",
    "precipitation rate",
    "cycle and soak",
  ],
  relatedTools: [
    "timer",
    "rainwater-collection-calculator",
    "pipe-flow-rate-calculator",
    "soil-calculator",
  ],
})
