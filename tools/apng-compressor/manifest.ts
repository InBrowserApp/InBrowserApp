import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "minimize-2",
  tags: ["apng", "animated png", "compress", "lossless", "file size"],
  relatedGroups: ["image-file-optimization"],
  relatedTools: [
    "line-animated-sticker-checker",
    "gif-to-apng-converter",
    "apng-maker",
    "animation-frame-extractor",
  ],
})
