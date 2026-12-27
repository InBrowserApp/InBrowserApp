import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "car",
  tags: [
    "car CO2 emissions calculator",
    "trip carbon footprint",
    "tailpipe emissions",
    "CO₂ per km",
    "gasoline",
    "diesel",
    "petrol",
    "MPG",
    "carpool",
  ],
  relatedTools: [
    "fuel-economy-calculator",
    "fuel-cost-calculator",
    "ev-vs-gas-cost-calculator",
  ],
})
