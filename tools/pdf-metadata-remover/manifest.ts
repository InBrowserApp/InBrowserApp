import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "eraser",
  tags: [
    "pdf",
    "metadata",
    "remove",
    "author",
    "document properties",
    "xmp",
    "privacy",
    "offline",
  ],
  relatedGroups: ["pdf-protection"],
  relatedTools: ["pdf-info-viewer", "pdf-redactor", "protect-pdf"],
})
