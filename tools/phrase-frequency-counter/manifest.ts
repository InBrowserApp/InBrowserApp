import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "list-ordered",
  relatedGroups: ["text-analysis"],
  relatedTools: [
    "text-statistics",
    "word-cloud-generator",
    "find-and-replace-text",
  ],
  tags: [
    "phrase frequency counter",
    "word frequency",
    "repeated phrases",
    "n-grams",
    "bigrams",
    "trigrams",
    "word combinations",
    "survey responses",
    "text analysis",
  ],
})
