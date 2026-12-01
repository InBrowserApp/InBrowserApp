import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "minimize-2",
  tags: ["gif", "animation", "compress", "optimize", "lossless", "file-size"],
  relatedGroups: ["image-file-optimization"],
  relatedTools: [
    "gif-maker",
    "gif-to-animated-webp-converter",
    "gif-to-apng-converter",
  ],
})
