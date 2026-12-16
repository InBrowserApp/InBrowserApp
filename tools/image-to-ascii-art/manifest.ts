import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["text"],
  relatedGroups: ["text-art"],
  relatedTools: [
    "ascii-art-generator",
    "image-cropper",
    "image-to-text-converter",
  ],
  icon: "file-image",
  tags: [
    "image to ASCII",
    "ASCII art",
    "photo to text art",
    "picture to ASCII",
    "character art",
    "ASCII converter",
  ],
})
