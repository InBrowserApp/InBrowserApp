import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: [
    "cbz",
    "cbr",
    "epub",
    "comic",
    "manga",
    "archive",
    "fixed layout",
    "converter",
  ],
  relatedGroups: ["comic-book"],
  relatedTools: ["epub-reader", "cbz-reader", "epub-validator"],
})
