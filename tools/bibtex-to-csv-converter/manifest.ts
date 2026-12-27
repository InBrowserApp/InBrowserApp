import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["text"],
  icon: "book-open",
  relatedGroups: ["bibliography-tools"],
  relatedTools: [
    "bibliography-converter",
    "ris-to-csv-converter",
    "csv-editor",
    "csv-duplicate-remover",
  ],
  tags: [
    "BibTeX to CSV",
    "BibTeX to Excel",
    "BIB to CSV",
    "BibLaTeX",
    "Zotero",
    "JabRef",
    "citation keys",
    "reference list",
    "literature review",
  ],
})
