import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["pdf"],
  icon: "book-open",
  tags: [
    "azw3",
    "pdf",
    "ebook",
    "azw3 to pdf",
    "kf8",
    "kindle",
    "print",
    "converter",
  ],
  relatedGroups: ["mobi-ebook"],
  relatedTools: ["pdf-viewer", "pdf-to-epub-converter"],
})
