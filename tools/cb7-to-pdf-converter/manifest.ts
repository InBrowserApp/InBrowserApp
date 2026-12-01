import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["cb7", "7z", "comic", "manga", "pdf", "converter", "offline"],
  relatedGroups: ["comic-book"],
  relatedTools: ["cb7-reader", "pdf-viewer", "comic-image-extractor"],
})
