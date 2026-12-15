import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: ["pdf-text-extractor", "rich-text-cleaner", "text-line-sorter"],
  icon: "text-wrap",
  tags: [
    "remove line breaks",
    "join lines",
    "newlines",
    "unwrap",
    "paragraphs",
    "pdf",
  ],
})
