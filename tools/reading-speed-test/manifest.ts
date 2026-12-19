import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "book-open",
  relatedTools: ["text-statistics", "typing-speed-test", "flashcard-maker"],
  tags: [
    "reading speed test",
    "WPM",
    "words per minute",
    "reading comprehension",
    "reading practice",
    "characters per minute",
  ],
})
