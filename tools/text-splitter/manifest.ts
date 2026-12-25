import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "split",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "text-statistics",
    "merge-text-files",
    "remove-line-breaks",
    "file-splitter-joiner",
  ],
  tags: [
    "text splitter",
    "character limit",
    "split long messages",
    "split text into chunks",
    "text divider",
    "UTF-16",
    "grapheme clusters",
    "TXT",
    "ZIP",
  ],
})
