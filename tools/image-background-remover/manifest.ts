import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "scissors",
  tags: [
    "background removal",
    "transparent png",
    "cutout",
    "product photo",
    "portrait",
  ],
  relatedGroups: ["image-composition"],
  relatedTools: ["image-cropper", "image-to-png-converter"],
})
