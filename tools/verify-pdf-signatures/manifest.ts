import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-check",
  tags: [
    "pdf",
    "digital signature",
    "verify",
    "validate",
    "certificate",
    "timestamp",
    "pades",
    "integrity",
  ],
  relatedGroups: ["pdf-signatures"],
  relatedTools: ["sign-pdf", "pdf-info-viewer"],
})
