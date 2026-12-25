import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-analysis", "unicode-text"],
  relatedTools: [
    "text-statistics",
    "unicode-invisible-character-checker",
    "unicode-normalizer",
  ],
  icon: "messages-square",
  tags: [
    "SMS",
    "character counter",
    "SMS length",
    "SMS segments",
    "GSM-7",
    "UCS-2",
    "Unicode",
    "text message",
  ],
})
