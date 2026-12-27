import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "pencil",
  relatedGroups: ["image-color-analysis"],
  tags: [
    "photo to sketch",
    "pencil sketch",
    "picture to drawing",
    "image to pencil sketch",
    "sketch filter",
    "black and white sketch",
    "pencil drawing effect",
  ],
  relatedTools: [
    "image-dithering",
    "image-vectorizer",
    "image-cropper",
    "image-brightness-contrast",
  ],
})
