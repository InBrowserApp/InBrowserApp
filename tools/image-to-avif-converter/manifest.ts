import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "avif", "converter", "compress", "resize", "batch"],
  relatedGroups: ["still-image-conversion"],
  relatedTools: ["image-to-webp-converter", "batch-image-converter"],
})
