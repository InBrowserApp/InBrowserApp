import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  secondaryCategories: ["document"],
  relatedTools: [
    "bulk-barcode-label-generator",
    "printer-test-page-generator",
    "invoice-receipt-generator",
    "csv-editor",
  ],
  icon: "mails",
  tags: [
    "address labels",
    "mailing",
    "Avery 5160",
    "Avery L7163",
    "CSV",
    "print",
  ],
})
