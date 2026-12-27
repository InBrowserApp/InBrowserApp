import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "ratio",
  relatedTools: [
    "add-border-to-image",
    "image-resizer",
    "image-cropper",
    "blur-image",
  ],
  tags: [
    "no crop",
    "fit photo",
    "resize without cropping",
    "blurred background",
    "square photo",
    "Instagram story",
    "aspect ratio",
    "PNG",
  ],
})
