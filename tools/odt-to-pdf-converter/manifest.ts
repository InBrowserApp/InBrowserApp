import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: [
    "odt",
    "ott",
    "opendocument",
    "libreoffice",
    "pdf",
    "document",
    "converter",
  ],
  relatedGroups: ["odt"],
  relatedTools: ["odt-viewer"],
})
