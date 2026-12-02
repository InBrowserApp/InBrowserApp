import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "minimize-2",
  tags: [
    "powerpoint",
    "pptx",
    "compress",
    "reduce",
    "file size",
    "images",
    "jpg",
    "png",
    "presentation",
  ],
  relatedGroups: ["pptx-presentation"],
  relatedTools: [
    "pptx-viewer",
    "office-media-extractor",
    "image-size-compressor",
  ],
})
