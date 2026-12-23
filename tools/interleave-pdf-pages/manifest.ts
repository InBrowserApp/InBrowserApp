import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "merge",
  tags: [
    "pdf",
    "merge",
    "alternate pages",
    "duplex scan",
    "odd and even pages",
    "offline",
  ],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-page-organizer", "pdf-splitter", "pdf-merger"],
})
