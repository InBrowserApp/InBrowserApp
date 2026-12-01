import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "image",
    "jpg",
    "jpeg",
    "converter",
    "heic",
    "heif",
    "tiff",
    "jxl",
    "jpeg2000",
    "ico",
  ],
  relatedGroups: ["still-image-conversion"],
  relatedTools: ["image-to-png-converter", "batch-image-converter"],
})
