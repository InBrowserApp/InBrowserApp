import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "file-text",
  tags: [
    "epub",
    "word",
    "docx",
    "ebook",
    "microsoft word",
    "editable",
    "converter",
  ],
  relatedGroups: ["epub-reading"],
  relatedTools: [
    "microsoft-word-viewer",
    "epub-reader",
    "docx-to-epub-converter",
  ],
})
