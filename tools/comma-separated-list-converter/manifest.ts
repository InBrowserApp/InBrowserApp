import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "list-ordered",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "add-prefix-suffix",
    "text-line-sorter",
    "list-comparer",
    "csv-transposer",
  ],
  tags: [
    "comma separator",
    "column to comma separated list",
    "comma to newline",
    "lines to CSV",
    "delimited list",
    "split list",
    "join lines",
    "semicolon",
    "tab separated",
  ],
})
