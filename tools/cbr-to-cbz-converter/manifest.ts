import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "archive",
  tags: ["cbr", "rar", "cbz", "zip", "comic", "manga", "converter"],
  relatedGroups: ["comic-book"],
  relatedTools: ["cbz-reader", "cbr-reader", "cbz-to-epub-converter"],
})
