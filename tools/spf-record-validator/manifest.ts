import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["email-authentication"],
  relatedTools: ["dmarc-report-viewer", "dns-lookup"],
  category: "network",
  icon: "mail",
  tags: [
    "spf",
    "dns",
    "txt",
    "email",
    "authentication",
    "rfc-7208",
    "syntax",
    "validator",
  ],
})
