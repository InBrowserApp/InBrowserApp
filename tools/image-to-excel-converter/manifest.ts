import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  tags: [
    "image to excel",
    "table screenshot to excel",
    "photo to excel",
    "ocr",
    "invoice",
    "quote",
    "xlsx",
  ],
  relatedGroups: ["image-text-extraction", "spreadsheet-data"],
  relatedTools: [
    "image-to-text-converter",
    "image-perspective-corrector",
    "extract-pdf-tables",
    "xlsx-viewer",
  ],
})
