import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "ruler",
  relatedTools: ["bmi-calculator", "body-fat-calculator", "unit-converter"],
  tags: [
    "waist to height ratio",
    "WHtR",
    "waist circumference",
    "half your height",
    "central adiposity",
    "waist height calculator",
  ],
})
