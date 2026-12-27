import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "book-open",
  relatedGroups: ["text-analysis"],
  relatedTools: [
    "text-statistics",
    "phrase-frequency-counter",
    "reading-speed-test",
  ],
  tags: [
    "readability checker",
    "Flesch reading ease",
    "Flesch-Kincaid grade level",
    "reading level",
    "syllable count",
    "English text",
    "long sentences",
  ],
})
