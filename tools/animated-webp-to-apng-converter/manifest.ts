import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "film",
  tags: ["image", "animation", "apng", "png", "webp", "converter", "offline"],
  relatedGroups: ["animated-image-conversion"],
  relatedTools: [
    "apng-to-animated-webp-converter",
    "animated-webp-to-gif-converter",
  ],
})
