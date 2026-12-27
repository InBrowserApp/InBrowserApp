import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["text"],
  icon: "book-open",
  relatedGroups: ["bibliography-tools"],
  relatedTools: [
    "bibliography-converter",
    "csv-editor",
    "csv-duplicate-remover",
  ],
  tags: [
    "RIS to CSV",
    "RIS to Excel",
    "bibliography",
    "citation export",
    "references",
    "Zotero",
    "EndNote",
    "literature review",
    "research information systems",
  ],
})
