import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["odt", "ott", "opendocument", "libreoffice", "document", "viewer"],
  relatedGroups: ["odt"],
  relatedTools: ["odt-to-pdf-converter"],
})
