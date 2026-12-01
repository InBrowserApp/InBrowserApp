import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["image"],
  icon: "image",
  tags: ["pdf", "image", "converter", "export", "offline"],
  relatedGroups: ["pdf-content-extraction"],
})
