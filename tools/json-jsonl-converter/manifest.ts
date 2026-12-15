import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  secondaryCategories: ["developer"],
  icon: "arrow-left-right",
  tags: [
    "JSON to JSONL",
    "JSONL to JSON",
    "JSON Lines",
    "NDJSON",
    "newline-delimited JSON",
    "JSON array",
  ],
  relatedGroups: ["json-inspection"],
  relatedTools: [
    "jsonl-viewer",
    "jsonl-to-csv-converter",
    "json-formatter",
    "json-repair",
  ],
})
