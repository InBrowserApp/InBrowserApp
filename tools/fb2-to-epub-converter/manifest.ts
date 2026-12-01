import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: ["ebook", "fb2", "fbz", "fictionbook", "epub", "converter"],
  relatedGroups: ["fb2-ebook"],
  relatedTools: ["fb2-reader", "fb2-to-pdf-converter"],
})
