import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: [
    "fb2",
    "fbz",
    "fictionbook",
    "ebook",
    "reader",
    "viewer",
    "book",
    "offline",
    "document",
  ],
  relatedGroups: ["fb2-ebook"],
  relatedTools: ["fb2-to-epub-converter", "fb2-to-pdf-converter"],
})
