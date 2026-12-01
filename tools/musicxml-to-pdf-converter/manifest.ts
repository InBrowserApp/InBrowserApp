import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["music"],
  icon: "file-music",
  tags: [
    "musicxml",
    "mxl",
    "musicxml to pdf",
    "mxl to pdf",
    "sheet music",
    "print score",
    "converter",
  ],
  relatedGroups: ["musicxml-notation", "music-score-pdf"],
  relatedTools: [
    "musicxml-to-image-converter",
    "midi-to-sheet-music",
    "pdf-viewer",
  ],
})
