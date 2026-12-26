import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "list-ordered",
  relatedTools: [
    "list-comparer",
    "text-line-sorter",
    "sequence-calculator",
    "csv-editor",
  ],
  tags: [
    "missing number finder",
    "find missing numbers in a list",
    "missing sequence numbers",
    "number gaps",
    "invoice numbers",
    "missing IDs",
    "Excel",
  ],
})
