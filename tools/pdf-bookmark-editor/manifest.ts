import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "bookmark",
  tags: [
    "pdf",
    "bookmark",
    "outline",
    "table of contents",
    "navigation",
    "offline",
  ],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: [
    "pdf-splitter",
    "pdf-viewer",
    "pdf-page-organizer",
    "pdf-merger",
  ],
})
