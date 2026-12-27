import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "droplets",
  relatedTools: [
    "timer",
    "tally-counter",
    "unit-converter",
    "drip-irrigation-calculator",
  ],
  tags: [
    "water leak",
    "dripping faucet",
    "leaky tap",
    "drip calculator",
    "water waste",
    "leak cost",
    "water bill",
    "US gallons",
    "liters",
  ],
})
