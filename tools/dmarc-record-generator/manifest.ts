import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["email-authentication"],
  relatedTools: ["dmarc-report-viewer", "dns-lookup", "spf-record-validator"],
  category: "network",
  icon: "file-check",
  tags: [
    "dmarc",
    "dns",
    "txt",
    "email",
    "spf",
    "dkim",
    "policy",
    "generator",
    "rua",
  ],
})
