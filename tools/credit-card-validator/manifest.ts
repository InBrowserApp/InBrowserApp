import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["financial-identifiers"],
  relatedTools: ["iban-validator", "bic-swift-validator"],
  icon: "credit-card",
  tags: ["credit-card", "validator", "luhn", "payment", "finance"],
})
