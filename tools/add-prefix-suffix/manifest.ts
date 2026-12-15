import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "text-line-sorter",
    "remove-line-breaks",
    "regex-tester-replacer",
  ],
  icon: "braces",
  tags: [
    "add text to each line",
    "prefix",
    "suffix",
    "prepend",
    "append",
    "wrap lines",
    "quote list",
  ],
})
