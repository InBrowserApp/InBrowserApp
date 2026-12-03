import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  secondaryCategories: ["json"],
  icon: "file-check",
  tags: [
    "Google Shopping feed validator",
    "Google Merchant Center product data",
    "product feed checker",
    "XML feed",
    "TSV feed",
    "price and availability",
  ],
  relatedTools: [
    "shopify-product-csv-validator",
    "csv-editor",
    "xml-schema-validator",
  ],
})
