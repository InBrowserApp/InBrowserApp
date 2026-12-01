import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: [
    "ebook",
    "epub",
    "mobi",
    "azw3",
    "fb2",
    "html",
    "text",
    "txt",
    "export",
    "converter",
  ],
  relatedGroups: ["epub-reading"],
  relatedTools: ["epub-reader", "html-viewer", "epub-validator"],
})
