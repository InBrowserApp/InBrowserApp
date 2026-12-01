import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "eye-off",
  tags: [
    "pdf",
    "redact",
    "black out",
    "privacy",
    "sensitive information",
    "offline",
  ],
  relatedGroups: ["pdf-protection"],
  relatedTools: ["pdf-metadata-remover", "pdf-viewer", "protect-pdf"],
})
