import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "blend",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "image-brightness-contrast",
    "image-cropper",
    "image-sharpener",
    "image-opacity",
  ],
  tags: [
    "vignette effect",
    "add vignette to photo",
    "darken edges",
    "white vignette",
    "photo vignette filter",
    "lighten edges",
  ],
})
