import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["video", "math"],
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "image-resizer",
    "image-cropper",
    "video-cropper",
    "screen-size-ppi-calculator",
  ],
  icon: "ratio",
  tags: [
    "aspect ratio",
    "pixel dimensions",
    "resolution",
    "width",
    "height",
    "16:9",
    "9:16",
    "proportions",
  ],
})
