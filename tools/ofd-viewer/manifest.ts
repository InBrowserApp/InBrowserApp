import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["ofd", "viewer", "reader", "invoice", "document", "offline"],
  relatedGroups: ["ofd-document"],
  relatedTools: ["ofd-to-pdf-converter"],
})
