import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["chinese-text-tools"],
  relatedTools: ["chinese-text-converter", "chinese-to-pinyin"],
  icon: "text",
  tags: [
    "chinese",
    "typography",
    "format",
    "spacing",
    "punctuation",
    "markdown",
    "hanzi",
  ],
})
