import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-analysis"],
  relatedTools: ["case-converter", "unicode-invisible-character-checker"],
  icon: "file-text",
  tags: [
    "text",
    "statistics",
    "word",
    "count",
    "character",
    "line",
    "paragraph",
  ],
})
