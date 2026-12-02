import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "ofd",
    "invoice",
    "vat",
    "chinese",
    "tax",
    "invoice number",
    "extract",
    "json",
  ],
  relatedGroups: ["ofd-document"],
  relatedTools: ["ofd-viewer", "ofd-to-pdf-converter"],
})
