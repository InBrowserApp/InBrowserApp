import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "gauge",
  tags: [
    "RPM to speed calculator",
    "RPM to MPH",
    "MPH to RPM",
    "speed by gear",
    "cruising RPM",
    "final drive ratio",
    "transmission gearing",
    "tire circumference",
    "km/h",
  ],
  relatedTools: [
    "tire-size-calculator",
    "gear-ratio-calculator",
    "horsepower-calculator",
    "fuel-economy-calculator",
  ],
})
