import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math"],
  icon: "droplets",
  tags: [
    "cholesterol converter",
    "triglycerides converter",
    "mg/dL to mmol/L",
    "mmol/L to mg/dL",
    "lipid panel",
    "LDL cholesterol",
    "HDL cholesterol",
  ],
  relatedTools: ["blood-sugar-converter", "hba1c-converter", "unit-converter"],
})
