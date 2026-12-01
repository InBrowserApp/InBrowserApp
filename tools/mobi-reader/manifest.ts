import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: [
    "mobi",
    "azw",
    "azw3",
    "prc",
    "kindle",
    "ebook",
    "book",
    "reader",
    "viewer",
    "offline",
    "document",
  ],
  relatedGroups: ["mobi-ebook"],
  relatedTools: ["mobi-to-epub-converter", "mobi-to-pdf-converter"],
})
