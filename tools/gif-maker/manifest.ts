import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "film",
  tags: ["image", "gif", "animation", "frames", "maker", "offline"],
  relatedGroups: ["animated-image-creation"],
  relatedTools: ["apng-maker", "animated-webp-maker", "video-to-gif"],
})
