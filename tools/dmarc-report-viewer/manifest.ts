import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["email-authentication"],
  relatedTools: ["spf-record-validator", "dns-lookup"],
  category: "network",
  icon: "table-2",
  tags: [
    "dmarc",
    "rua",
    "xml",
    "report",
    "email",
    "spf",
    "dkim",
    "authentication",
    "viewer",
  ],
})
