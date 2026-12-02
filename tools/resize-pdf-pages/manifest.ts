import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "ruler",
  tags: [
    "pdf",
    "resize",
    "page size",
    "paper size",
    "a4",
    "letter",
    "printing",
  ],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["crop-pdf", "pdf-page-organizer", "pdf-merger"],
})
