import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math"],
  icon: "droplets",
  tags: [
    "blood sugar converter",
    "blood glucose",
    "mg/dL to mmol/L",
    "mmol/L to mg/dL",
    "glucose meter",
    "g/L",
    "glucose concentration",
  ],
  relatedTools: [
    "hba1c-converter",
    "unit-converter",
    "solution-concentration-calculator",
  ],
})
