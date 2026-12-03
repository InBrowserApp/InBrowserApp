import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["document"],
  icon: "book-open",
  tags: ["djvu", "djv", "viewer", "reader", "scanned", "book", "document"],
  relatedGroups: ["djvu"],
})
