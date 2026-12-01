import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-text",
  tags: ["pdf", "split", "extract", "pages", "document", "offline"],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-page-organizer", "pdf-merger", "pdf-page-number-adder"],
})
