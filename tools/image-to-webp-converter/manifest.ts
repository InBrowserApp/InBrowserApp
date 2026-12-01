import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "webp", "converter", "compress", "resize", "batch"],
  relatedGroups: ["still-image-conversion"],
  relatedTools: ["image-to-avif-converter", "batch-image-converter"],
})
