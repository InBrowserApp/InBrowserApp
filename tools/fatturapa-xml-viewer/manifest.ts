import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["finance"],
  icon: "receipt-text",
  tags: [
    "fatturapa",
    "fattura elettronica",
    "xml",
    "italy",
    "fpr12",
    "fpa12",
    "sdi",
    "invoice",
    "print",
  ],
  relatedGroups: ["invoice-documents"],
  relatedTools: [
    "e-invoice-viewer",
    "invoice-receipt-generator",
    "xml-schema-validator",
  ],
})
