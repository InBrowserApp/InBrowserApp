import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["cbr", "rar", "comic", "manga", "pdf", "converter", "offline"],
  relatedGroups: ["comic-book"],
  relatedTools: ["cbr-reader", "pdf-viewer", "cbr-to-cbz-converter"],
})
