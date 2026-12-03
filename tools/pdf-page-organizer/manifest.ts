import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-text",
  tags: [
    "pdf",
    "organize",
    "reorder",
    "rotate",
    "delete",
    "blank pages",
    "duplex scan",
    "offline",
  ],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-merger", "pdf-splitter", "pdf-page-number-adder"],
})
