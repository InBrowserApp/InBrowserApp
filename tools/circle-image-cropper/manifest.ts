import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "circle-dot",
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "image-cropper",
    "image-resizer",
    "image-background-remover",
    "image-size-compressor",
  ],
  tags: [
    "circle crop",
    "circle image cropper",
    "round photo",
    "circular image",
    "profile picture",
    "avatar",
    "transparent PNG",
    "crop image into circle",
  ],
})
