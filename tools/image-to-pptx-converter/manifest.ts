import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["image"],
  icon: "presentation",
  relatedGroups: ["pptx-presentation"],
  relatedTools: [
    "pptx-to-image-converter",
    "pdf-to-pptx-converter",
    "image-to-pdf-converter",
    "pptx-viewer",
  ],
  tags: [
    "JPG to PPT",
    "PNG to PowerPoint",
    "images to PPTX",
    "photos to slides",
    "photo slideshow",
    "WebP to PowerPoint",
    "presentation",
  ],
})
