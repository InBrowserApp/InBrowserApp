import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["financial-calculators"],
  relatedTools: ["sales-tax-calculator", "printer-test-page-generator"],
  icon: "file-text",
  tags: ["invoice", "receipt", "payment", "line items", "print", "PDF"],
})
