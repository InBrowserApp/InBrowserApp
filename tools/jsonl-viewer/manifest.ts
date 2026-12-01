import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "list-tree",
  tags: [
    "json",
    "jsonl",
    "json lines",
    "ndjson",
    "newline-delimited json",
    "viewer",
    "validator",
    "logs",
    "records",
  ],
  relatedGroups: ["json-inspection"],
  relatedTools: ["jsonl-to-csv-converter", "json-formatter", "jsonpath-tester"],
})
