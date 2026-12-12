import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "scissors",
  tags: [
    "pdf",
    "split",
    "split by bookmarks",
    "chapters",
    "extract",
    "pages",
    "document",
    "offline",
  ],
  relatedGroups: ["pdf-page-editing"],
  relatedTools: [
    "pdf-bookmark-editor",
    "pdf-page-organizer",
    "pdf-merger",
    "pdf-page-number-adder",
  ],
})
