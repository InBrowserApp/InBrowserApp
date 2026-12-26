import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "scale",
  relatedTools: [
    "bmi-calculator",
    "body-fat-calculator",
    "waist-to-height-ratio-calculator",
    "unit-converter",
  ],
  tags: [
    "BSA calculator",
    "body surface area",
    "Mosteller formula",
    "Du Bois formula",
    "Dubois",
    "height and weight",
    "m²",
  ],
})
