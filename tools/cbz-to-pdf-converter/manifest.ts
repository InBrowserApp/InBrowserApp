import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["cbz", "comic", "archive", "pdf", "converter", "offline"],
  relatedGroups: ["comic-book"],
  relatedTools: ["cbz-reader", "pdf-viewer", "comic-image-extractor"],
})
