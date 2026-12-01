import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "batch",
    "bulk",
    "image",
    "converter",
    "heic",
    "heif",
    "tiff",
    "jpg",
    "jpeg",
    "png",
    "webp",
    "avif",
    "gif",
    "bmp",
    "ico",
    "jxl",
    "jp2",
    "jpeg 2000",
    "zip",
  ],
  relatedGroups: ["still-image-conversion"],
  relatedTools: ["image-to-webp-converter", "image-to-jpg-converter"],
})
