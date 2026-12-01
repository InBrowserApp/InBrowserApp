import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "image",
    "png",
    "converter",
    "heic",
    "heif",
    "tiff",
    "jxl",
    "jpeg2000",
    "ico",
  ],
  relatedGroups: ["still-image-conversion"],
  relatedTools: ["image-to-jpg-converter", "batch-image-converter"],
})
