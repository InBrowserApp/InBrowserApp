import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "film",
  tags: ["image", "animation", "avif", "gif", "apng", "webp", "converter"],
  relatedGroups: ["animated-image-conversion"],
  relatedTools: ["gif-to-animated-webp-converter", "apng-maker"],
})
