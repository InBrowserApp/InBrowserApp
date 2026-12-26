import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math"],
  icon: "droplets",
  tags: [
    "HbA1c converter",
    "A1C calculator",
    "glycated hemoglobin",
    "glycated haemoglobin",
    "NGSP",
    "DCCT",
    "IFCC",
    "percent to mmol/mol",
    "estimated average glucose",
    "eAG",
    "mg/dL",
    "mmol/L",
  ],
  relatedTools: ["unit-converter", "date-age-calculator", "bmi-calculator"],
})
