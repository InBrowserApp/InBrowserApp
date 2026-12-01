import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["pdf"],
  icon: "book-open",
  tags: [
    "mobi",
    "pdf",
    "ebook",
    "mobi to pdf",
    "mobipocket",
    "kindle",
    "azw",
    "prc",
    "print",
    "converter",
  ],
  relatedGroups: ["mobi-ebook"],
  relatedTools: ["mobi-reader", "mobi-to-epub-converter"],
})
