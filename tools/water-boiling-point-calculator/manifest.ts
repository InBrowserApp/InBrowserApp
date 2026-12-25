import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  tags: [
    "water boiling point calculator",
    "boiling point at altitude",
    "elevation",
    "atmospheric pressure",
    "high altitude cooking",
    "saturation temperature",
    "barometric pressure",
    "Celsius",
    "Fahrenheit",
  ],
  relatedTools: [
    "coffee-to-water-ratio-calculator",
    "unit-converter",
    "dew-point-calculator",
  ],
})
