import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["business-identifiers"],
  relatedTools: ["iban-validator"],
  icon: "file-text",
  tags: ["vat", "tax", "validator", "business", "finance", "eu"],
})
