import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "book-open",
  tags: [
    "pdf",
    "booklet",
    "pages per sheet",
    "n-up",
    "imposition",
    "printing",
    "handouts",
  ],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: ["resize-pdf-pages", "crop-pdf", "pdf-page-organizer"],
})
