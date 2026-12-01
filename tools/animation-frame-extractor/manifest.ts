import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "layers",
  tags: ["gif", "apng", "webp", "animation", "frames", "png", "zip"],
  relatedGroups: ["animated-image-conversion"],
  relatedTools: ["image-to-png-converter", "gif-compressor", "gif-maker"],
})
