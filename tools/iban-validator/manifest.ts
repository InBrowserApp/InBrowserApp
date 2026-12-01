import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["bank-identifiers"],
  relatedTools: ["bic-swift-validator"],
  icon: "file-text",
  tags: ["iban", "validator", "bank", "finance", "payment"],
})
