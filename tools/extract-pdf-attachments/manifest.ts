import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "paperclip",
  tags: [
    "pdf",
    "attachment",
    "embedded file",
    "extract",
    "invoice",
    "xml",
    "zip",
  ],
  relatedGroups: ["pdf-content-extraction"],
  relatedTools: [
    "pdf-image-extractor",
    "pdf-text-extractor",
    "pdf-info-viewer",
  ],
})
