import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["image"],
  icon: "file-image",
  tags: ["pdf", "image", "extractor", "embedded", "jpg", "png", "zip"],
  relatedGroups: ["pdf-content-extraction"],
  relatedTools: [
    "pdf-to-image-converter",
    "pdf-text-extractor",
    "image-to-pdf-converter",
  ],
})
