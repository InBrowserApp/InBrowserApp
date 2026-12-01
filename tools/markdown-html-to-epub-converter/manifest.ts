import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "book-open",
  tags: ["markdown", "html", "epub", "ebook", "chapters", "converter"],
  relatedGroups: ["epub-reading"],
  relatedTools: ["epub-reader", "epub-validator", "markdown-previewer"],
})
