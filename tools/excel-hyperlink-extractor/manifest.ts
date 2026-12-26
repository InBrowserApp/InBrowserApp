import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  icon: "link-2",
  tags: [
    "extract hyperlinks from Excel",
    "extract URLs",
    "Excel links",
    "cell links",
    "XLSX",
    "XLSM",
    "HYPERLINK",
    "CSV",
  ],
  relatedTools: [
    "excel-formula-extractor",
    "xlsx-viewer",
    "url-extractor",
    "pdf-link-extractor",
  ],
})
