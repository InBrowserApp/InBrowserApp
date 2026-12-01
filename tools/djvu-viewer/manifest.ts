import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "book-open",
  tags: ["djvu", "djv", "viewer", "reader", "scanned", "book", "document"],
  relatedGroups: ["djvu"],
  relatedTools: ["djvu-to-pdf-converter"],
})
