import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "book-open",
  tags: [
    "chm",
    "compiled html help",
    "windows help",
    "manual",
    "ebook",
    "viewer",
    "reader",
  ],
  relatedGroups: ["chm"],
  relatedTools: ["chm-to-pdf-converter"],
})
