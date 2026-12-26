import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "remove-line-breaks",
    "text-splitter",
    "text-statistics",
    "add-line-numbers",
  ],
  icon: "text-wrap",
  tags: [
    "text wrapper",
    "word wrap",
    "hard wrap",
    "insert line breaks",
    "characters per line",
    "reflow paragraphs",
    "72 characters",
    "80 characters",
  ],
})
