import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "layout-grid",
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-splitter", "pdf-page-organizer", "pdf-viewer"],
  tags: [
    "pdf",
    "print",
    "tile",
    "poster",
    "sewing",
    "pattern",
    "paper",
    "a0",
    "a1",
    "a4",
    "letter",
    "offline",
  ],
})
