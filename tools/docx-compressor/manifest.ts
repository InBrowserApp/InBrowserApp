import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "minimize-2",
  tags: [
    "word",
    "docx",
    "compress",
    "reduce",
    "file size",
    "images",
    "jpeg",
    "png",
    "editable document",
  ],
  relatedGroups: ["word-document"],
  relatedTools: [
    "microsoft-word-viewer",
    "office-media-extractor",
    "word-document-cleaner",
  ],
})
