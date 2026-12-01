import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "scan-text",
  tags: ["ocr", "image to text", "screenshot", "photo", "multilingual", "txt"],
  relatedGroups: ["image-text-extraction"],
  relatedTools: ["pdf-ocr", "image-cropper"],
})
