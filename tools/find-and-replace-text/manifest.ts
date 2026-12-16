import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: ["regex-tester-replacer", "text-diff", "add-prefix-suffix"],
  icon: "search",
  tags: [
    "find and replace",
    "search and replace",
    "replace all",
    "remove text",
    "multiline",
    "literal text",
  ],
})
