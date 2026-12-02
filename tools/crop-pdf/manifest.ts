import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "crop",
  tags: ["pdf", "crop", "trim", "white margins", "page edges", "scan"],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["pdf-page-organizer", "pdf-redactor", "pdf-viewer"],
})
