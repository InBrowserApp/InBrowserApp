import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["document"],
  relatedGroups: ["invoice-documents"],
  relatedTools: ["sales-tax-calculator", "pdf-viewer"],
  icon: "file-text",
  tags: ["invoice", "receipt", "payment", "line items", "print", "PDF"],
})
