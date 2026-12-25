import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "cake-slice",
  tags: [
    "oven temperature converter",
    "gas mark",
    "fan oven",
    "convection oven",
    "350 F to C",
    "baking chart",
    "Fahrenheit",
    "Celsius",
  ],
  relatedTools: [
    "unit-converter",
    "cake-pan-converter",
    "cups-to-grams-converter",
    "recipe-scaler",
  ],
})
