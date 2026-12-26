import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  tags: [
    "water hardness converter",
    "ppm to dH",
    "grains per gallon",
    "gpg",
    "CaCO3",
    "mmol/L",
    "water softener",
    "dishwasher",
    "general hardness",
  ],
  relatedTools: [
    "unit-converter",
    "solution-concentration-calculator",
    "coffee-to-water-ratio-calculator",
  ],
})
