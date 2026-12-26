import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  tags: [
    "ABA routing number validator",
    "US routing number checker",
    "routing transit number",
    "RTN",
    "ACH routing number",
    "Fedwire",
    "direct deposit",
    "check digit",
    "checksum",
  ],
  relatedGroups: ["bank-identifiers"],
  relatedTools: ["iban-validator", "bic-swift-validator"],
})
