import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "lock",
  tags: ["pdf", "password", "permissions", "decrypt", "offline"],
  relatedGroups: ["pdf-protection"],
  relatedTools: ["protect-pdf", "pdf-viewer"],
})
