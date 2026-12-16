import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["finance"],
  relatedGroups: ["unit-conversion"],
  relatedTools: ["fuel-cost-calculator", "unit-converter"],
  icon: "fuel",
  tags: [
    "fuel economy",
    "fuel consumption",
    "gas mileage",
    "MPG calculator",
    "miles per gallon",
    "odometer",
    "diesel",
    "petrol",
    "L/100 km",
    "km/L",
  ],
})
