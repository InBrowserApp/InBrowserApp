import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "film",
  tags: ["image", "animation", "frames", "maker", "offline", "apng", "png"],
  relatedGroups: ["animated-image-creation"],
  relatedTools: ["gif-maker", "animated-webp-maker"],
})
