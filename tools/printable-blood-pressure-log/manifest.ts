import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "activity",
  tags: [
    "blood pressure log",
    "printable blood pressure chart",
    "home blood pressure diary",
    "BP recording sheet",
    "morning and evening",
    "pulse",
    "weekly log",
    "PDF",
  ],
  relatedTools: [
    "pdf-merger",
    "printable-monthly-calendar",
    "apple-health-to-csv-converter",
  ],
})
