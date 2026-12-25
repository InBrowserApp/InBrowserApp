import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "text-line-sorter",
    "list-comparer",
    "find-and-replace-text",
    "text-log-viewer",
  ],
  icon: "search",
  tags: [
    "filter lines",
    "remove lines containing",
    "keep matching lines",
    "grep",
    "text filter",
    "log",
    "starts with",
    "ends with",
  ],
})
