import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: ["epub", "kepub", "kobo", "kobo epub", "ebook", "converter"],
  relatedGroups: ["epub-reading"],
  relatedTools: ["epub-reader", "epub-validator"],
})
