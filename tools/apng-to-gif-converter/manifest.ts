import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "film",
  tags: ["image", "animation", "gif", "converter", "offline", "apng", "png"],
  relatedGroups: ["animated-image-conversion"],
  relatedTools: ["gif-to-apng-converter", "apng-to-animated-webp-converter"],
})
