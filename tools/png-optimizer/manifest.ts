import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "png", "optimizer", "compression", "lossless", "oxipng"],
  relatedGroups: ["image-file-optimization"],
  relatedTools: ["image-size-compressor", "image-to-webp-converter"],
})
