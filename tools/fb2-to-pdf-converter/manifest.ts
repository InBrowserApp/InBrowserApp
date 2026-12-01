import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["pdf"],
  icon: "book-open",
  tags: [
    "fb2",
    "pdf",
    "ebook",
    "fb2 to pdf",
    "fictionbook",
    "print",
    "converter",
  ],
  relatedGroups: ["fb2-ebook"],
  relatedTools: ["fb2-reader", "fb2-to-epub-converter"],
})
