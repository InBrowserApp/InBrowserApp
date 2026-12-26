import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "columns-2",
  relatedTools: [
    "list-combination-generator",
    "join-csv-files",
    "merge-text-files",
    "add-prefix-suffix",
  ],
  tags: [
    "merge text",
    "line by line",
    "combine columns",
    "zip lists",
    "join lines",
    "paste",
  ],
})
