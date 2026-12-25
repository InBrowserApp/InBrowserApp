import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "crop",
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "gif-resizer",
    "gif-compressor",
    "image-cropper",
    "animation-frame-extractor",
  ],
  tags: [
    "gif cropper",
    "crop animated gif",
    "crop gif online",
    "remove GIF borders",
    "square gif",
    "crop animation",
  ],
})
