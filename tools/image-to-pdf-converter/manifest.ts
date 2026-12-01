import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["image"],
  icon: "file-text",
  tags: [
    "pdf",
    "image",
    "converter",
    "document",
    "offline",
    "tiff",
    "heic",
    "jxl",
    "jpeg2000",
  ],
  relatedTools: ["pdf-viewer", "pdf-merger"],
  relatedGroups: ["pdf-image-conversion"],
})
