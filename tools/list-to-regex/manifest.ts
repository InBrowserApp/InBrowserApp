import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  icon: "braces",
  relatedTools: [
    "regex-tester-replacer",
    "comma-separated-list-converter",
    "text-line-filter",
  ],
  tags: [
    "list to regex",
    "regex generator",
    "escape regex",
    "regular expression",
    "alternation",
    "literal text",
    "keyword list",
    "URL filter",
  ],
})
