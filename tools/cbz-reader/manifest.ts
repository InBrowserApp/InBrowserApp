import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "image",
  tags: ["cbz", "comic", "manga", "reader", "zip", "offline"],
  relatedGroups: ["comic-book"],
  relatedTools: [
    "cbz-to-pdf-converter",
    "comic-image-extractor",
    "cbz-to-epub-converter",
  ],
})
