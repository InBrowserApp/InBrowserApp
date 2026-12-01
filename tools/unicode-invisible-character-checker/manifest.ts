import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["unicode-text"],
  relatedTools: ["unicode-normalizer", "rich-text-cleaner"],
  icon: "search",
  tags: ["unicode", "text", "invisible", "bidi", "whitespace"],
})
