import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "gif", "webp", "converter", "animation", "batch"],
  relatedGroups: ["animated-image-conversion"],
  relatedTools: ["animated-webp-to-gif-converter", "gif-to-apng-converter"],
})
