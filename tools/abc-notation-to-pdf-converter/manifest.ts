import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["music"],
  icon: "file-music",
  tags: [
    "abc",
    "abc notation",
    "abc to pdf",
    "sheet music",
    "tune book",
    "print score",
    "converter",
  ],
  relatedGroups: ["abc-notation", "music-score-pdf"],
  relatedTools: ["musicxml-to-pdf-converter", "pdf-viewer"],
})
