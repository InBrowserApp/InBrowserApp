import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "minimize-2",
  tags: [
    "apng",
    "animated png",
    "compress",
    "lossless",
    "line",
    "animated sticker",
  ],
  relatedGroups: ["image-file-optimization"],
  relatedTools: [
    "gif-to-apng-converter",
    "apng-maker",
    "animation-frame-extractor",
  ],
})
