import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "palette",
  tags: [
    "brighten image",
    "darken photo",
    "brightness",
    "contrast",
    "saturation",
    "grayscale",
    "black and white",
    "photo adjustments",
    "image editor",
  ],
  relatedGroups: ["image-color-analysis"],
  relatedTools: ["image-histogram", "image-cropper", "image-resizer"],
})
