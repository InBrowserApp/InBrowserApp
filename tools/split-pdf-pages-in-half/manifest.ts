import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  icon: "columns-2",
  tags: [
    "pdf",
    "split in half",
    "book scan",
    "two-page spread",
    "split down the middle",
    "separate pages",
    "offline",
  ],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: [
    "crop-pdf",
    "pdf-splitter",
    "pdf-page-organizer",
    "pdf-booklet-pages-per-sheet",
  ],
})
