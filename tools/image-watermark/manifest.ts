import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "watermark", "text", "logo", "tile", "batch", "photo"],
  relatedGroups: ["image-composition"],
  relatedTools: ["image-resizer", "image-metadata-cleaner"],
})
