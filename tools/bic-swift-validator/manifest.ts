import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["bank-identifiers"],
  relatedTools: ["iban-validator"],
  icon: "file-text",
  tags: ["bic", "swift", "validator", "bank", "finance"],
})
