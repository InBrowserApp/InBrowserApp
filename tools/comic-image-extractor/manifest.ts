import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["image"],
  icon: "file-image",
  tags: [
    "comic",
    "manga",
    "cbz",
    "cbr",
    "cb7",
    "extract",
    "images",
    "jpg",
    "png",
    "zip",
  ],
  relatedGroups: ["comic-book"],
  relatedTools: ["images-to-cbz-converter", "cbz-reader", "cbr-reader"],
})
