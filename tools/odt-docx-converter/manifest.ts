import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "arrow-left-right",
  tags: ["odt", "docx", "opendocument", "word", "libreoffice", "converter"],
  relatedGroups: ["odt", "word-document"],
  relatedTools: ["odt-viewer", "microsoft-word-viewer", "odt-to-pdf-converter"],
})
