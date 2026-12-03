import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "gif", "apng", "animation", "converter", "offline"],
  relatedGroups: ["animated-image-conversion"],
  relatedTools: [
    "line-animated-sticker-checker",
    "apng-compressor",
    "apng-to-gif-converter",
    "gif-to-animated-webp-converter",
    "apng-maker",
  ],
})
