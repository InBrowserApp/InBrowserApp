import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: ["cbr", "rar", "comic", "manga", "reader"],
  relatedGroups: ["comic-book"],
  relatedTools: [
    "cbr-to-cbz-converter",
    "cbr-to-pdf-converter",
    "comic-image-extractor",
  ],
})
