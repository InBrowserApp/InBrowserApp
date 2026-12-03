import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["finance"],
  relatedGroups: ["invoice-documents"],
  icon: "receipt-text",
  tags: [
    "e-invoice",
    "e-rechnung",
    "xrechnung",
    "zugferd",
    "factur-x",
    "xml",
    "ubl",
    "cii",
    "vat",
    "viewer",
  ],
  relatedTools: [
    "xrechnung-zugferd-to-csv",
    "ofd-invoice-extractor",
    "pdf-viewer",
    "extract-pdf-attachments",
  ],
})
