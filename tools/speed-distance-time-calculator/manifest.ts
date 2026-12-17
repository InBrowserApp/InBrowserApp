import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["time", "science"],
  relatedGroups: ["unit-conversion"],
  icon: "gauge",
  relatedTools: [
    "running-pace-calculator",
    "unit-converter",
    "fuel-cost-calculator",
    "time-adder",
  ],
  tags: [
    "speed distance time calculator",
    "average speed",
    "travel time",
    "driving distance",
    "mph",
    "km/h",
    "knots",
    "distance formula",
  ],
})
