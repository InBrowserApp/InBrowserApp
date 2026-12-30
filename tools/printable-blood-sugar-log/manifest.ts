import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "droplets",
  tags: [
    "blood sugar log",
    "blood glucose monitoring chart",
    "diabetes diary",
    "weekly glucose record",
    "before and after meals",
    "mg/dL",
    "mmol/L",
    "printable PDF",
  ],
  relatedTools: [
    "blood-sugar-converter",
    "printable-blood-pressure-log",
    "printable-medication-tracker",
    "pdf-merger",
  ],
})
