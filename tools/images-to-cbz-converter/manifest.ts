import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["image"],
  icon: "archive",
  tags: [
    "images",
    "jpg",
    "png",
    "webp",
    "cbz",
    "comic",
    "manga",
    "cover",
    "converter",
  ],
  relatedGroups: ["comic-book"],
  relatedTools: ["cbz-reader", "comic-image-extractor", "cbz-to-pdf-converter"],
})
