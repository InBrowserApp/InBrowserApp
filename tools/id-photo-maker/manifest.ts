import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "contact-round",
  tags: ["id", "photo", "passport", "visa", "crop", "print", "pdf"],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-cropper", "image-resizer", "image-to-pdf-converter"],
})
