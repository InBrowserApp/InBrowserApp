import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  secondaryCategories: ["document"],
  icon: "file-image",
  relatedGroups: ["still-image-conversion"],
  tags: [
    "image to TIFF",
    "jpg to tiff",
    "png to tiff",
    "multipage TIFF",
    "TIF",
    "scan",
    "WebP",
    "DPI",
  ],
  relatedTools: [
    "tiff-merger-splitter",
    "image-to-pdf-converter",
    "image-to-png-converter",
    "image-dpi-changer",
  ],
})
