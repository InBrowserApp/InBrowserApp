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
  relatedGroups: ["pdf-privacy"],
  relatedTools: ["pdf-redactor", "pdf-info-viewer"],
})
