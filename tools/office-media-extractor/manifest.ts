import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-image",
  tags: [
    "office",
    "word",
    "powerpoint",
    "excel",
    "docx",
    "pptx",
    "xlsx",
    "extract",
    "embedded",
    "images",
    "audio",
    "video",
    "zip",
  ],
  relatedTools: [
    "microsoft-word-viewer",
    "pptx-viewer",
    "xlsx-viewer",
    "pdf-image-extractor",
  ],
})
