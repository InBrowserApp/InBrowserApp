import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: ["unicode-invisible-character-checker", "text-statistics"],
  icon: "eraser",
  tags: [
    "rich text",
    "paste",
    "formatting",
    "clipboard",
    "clean",
    "plain text",
  ],
})
