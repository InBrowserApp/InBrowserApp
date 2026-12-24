import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["image"],
  icon: "file-image",
  tags: [
    "pdf to tiff",
    "pdf to tif",
    "multi-page TIFF",
    "multipage TIFF",
    "PDF rasterizer",
    "300 DPI",
    "scan",
  ],
  relatedGroups: ["pdf-image-conversion"],
  relatedTools: [
    "pdf-to-image-converter",
    "tiff-merger-splitter",
    "image-to-pdf-converter",
    "image-to-tiff-converter",
  ],
})
