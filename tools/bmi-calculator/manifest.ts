import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "scale",
  relatedTools: ["unit-converter", "scientific-calculator"],
  tags: [
    "BMI calculator",
    "body mass index",
    "adult BMI",
    "BMI formula",
    "BMI categories",
    "height and weight",
    "kg/m²",
    "feet and inches",
    "pounds",
  ],
})
