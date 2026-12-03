import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "hash",
  tags: [
    "bates numbering",
    "bates stamping",
    "batch pdf",
    "pdf page numbers",
    "document index",
  ],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-page-number-adder", "pdf-page-organizer", "pdf-merger"],
})
