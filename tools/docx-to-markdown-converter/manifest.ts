import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "docx",
    "docm",
    "dotx",
    "dotm",
    "word",
    "markdown",
    "converter",
    "export",
    "local",
  ],
  relatedGroups: ["word-document"],
  relatedTools: [
    "microsoft-word-viewer",
    "microsoft-word-to-pdf-converter",
    "docx-to-epub-converter",
  ],
})
