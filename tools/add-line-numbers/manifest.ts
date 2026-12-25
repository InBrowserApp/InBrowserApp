import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "add-prefix-suffix",
    "text-line-filter",
    "text-line-sorter",
    "text-log-viewer",
  ],
  icon: "list-ordered",
  tags: [
    "add line numbers",
    "number lines",
    "numbered list",
    "line numbering",
    "prepend numbers",
    "sequential numbers",
    "zero padding",
  ],
})
