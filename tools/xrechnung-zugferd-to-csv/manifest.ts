import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["spreadsheet", "document"],
  icon: "table-2",
  tags: [
    "xrechnung",
    "zugferd",
    "factur-x",
    "e-invoice",
    "e-rechnung",
    "csv",
    "excel",
    "ubl",
    "cii",
    "batch",
    "vat",
  ],
  relatedGroups: ["invoice-documents"],
  relatedTools: ["e-invoice-viewer", "csv-editor", "extract-pdf-attachments"],
})
