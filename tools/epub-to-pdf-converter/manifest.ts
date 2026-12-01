import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["pdf"],
  icon: "book-open",
  tags: [
    "epub",
    "pdf",
    "ebook",
    "epub to pdf",
    "convert epub",
    "print",
    "converter",
  ],
  relatedGroups: ["epub-reading"],
  relatedTools: ["pdf-viewer", "epub-reader", "pdf-to-epub-converter"],
})
