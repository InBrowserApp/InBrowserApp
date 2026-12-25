import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "ruler",
  relatedTools: [
    "bmi-calculator",
    "bmr-calculator",
    "heart-rate-zone-calculator",
    "unit-converter",
  ],
  tags: [
    "body fat calculator",
    "body fat percentage",
    "US Navy method",
    "tape measure",
    "body composition",
    "waist circumference",
    "Hodgdon-Beckett",
    "Siri equation",
  ],
})
