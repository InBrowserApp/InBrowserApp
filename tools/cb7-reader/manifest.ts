import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: ["cb7", "7z", "7-zip", "comic", "manga", "reader"],
  relatedGroups: ["comic-book"],
  relatedTools: ["cb7-to-pdf-converter", "comic-image-extractor"],
})
