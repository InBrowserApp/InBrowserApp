import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-check",
  tags: [
    "Shopify CSV validator",
    "product CSV import",
    "Shopify product CSV checker",
    "variant options",
    "product handle",
    "CSV headers",
  ],
  relatedTools: [
    "csv-editor",
    "csv-to-xlsx-converter",
    "csv-to-json-converter",
  ],
})
