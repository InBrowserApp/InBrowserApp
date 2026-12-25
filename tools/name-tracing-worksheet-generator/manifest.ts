import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-pen-line",
  tags: [
    "name tracing worksheet generator",
    "handwriting practice",
    "name writing",
    "tracing letters",
    "preschool",
    "kindergarten",
    "printable worksheets",
    "PDF",
  ],
  relatedTools: [
    "lined-paper-generator",
    "chinese-handwriting-worksheet-generator",
    "flashcard-maker",
    "math-worksheet-generator",
  ],
})
