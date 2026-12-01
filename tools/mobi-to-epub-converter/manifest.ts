import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: ["ebook", "mobi", "azw", "azw3", "prc", "epub", "converter"],
  relatedGroups: ["mobi-ebook"],
  relatedTools: ["mobi-reader", "mobi-to-pdf-converter"],
})
