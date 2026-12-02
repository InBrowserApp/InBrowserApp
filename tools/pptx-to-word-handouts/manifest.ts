import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "powerpoint",
    "pptx",
    "word",
    "docx",
    "handout",
    "speaker notes",
    "print",
    "slides",
  ],
  relatedGroups: ["pptx-presentation", "word-document"],
  relatedTools: [
    "pptx-viewer",
    "pptx-to-pdf-converter",
    "microsoft-word-viewer",
  ],
})
