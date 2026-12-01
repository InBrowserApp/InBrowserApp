import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "lock",
  tags: ["pdf", "password", "protect", "encrypt", "lock", "aes-256", "offline"],
  relatedGroups: ["pdf-protection"],
  relatedTools: ["remove-pdf-owner-password", "pdf-redactor", "pdf-viewer"],
})
