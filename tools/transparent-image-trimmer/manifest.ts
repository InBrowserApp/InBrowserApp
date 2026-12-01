import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "scissors",
  tags: [
    "image",
    "crop",
    "trim",
    "transparent",
    "alpha",
    "padding",
    "png",
    "webp",
  ],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-cropper", "image-background-remover", "image-resizer"],
})
