import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-pen-line",
  tags: [
    "spelling worksheet generator",
    "look cover write check",
    "weekly spelling words",
    "dictation",
    "printable spelling test",
    "vocabulary practice",
    "PDF",
  ],
  relatedTools: [
    "word-scramble-maker",
    "name-tracing-worksheet-generator",
    "printable-flashcard-maker",
    "lined-paper-generator",
  ],
})
