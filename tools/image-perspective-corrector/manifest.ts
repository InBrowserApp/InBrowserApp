import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "scan-line",
  tags: ["image", "perspective", "document", "scan", "deskew", "crop", "photo"],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-cropper", "image-to-pdf-converter", "image-resizer"],
})
