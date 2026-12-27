import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "eraser",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "emoji-picker",
    "unicode-invisible-character-checker",
    "remove-accents",
    "text-diff",
  ],
  tags: [
    "remove emojis",
    "emoji remover",
    "strip emoji",
    "clean text",
    "Unicode",
    "emoji sequences",
  ],
})
