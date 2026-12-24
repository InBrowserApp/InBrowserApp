import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "split",
  tags: [
    "JSON file splitter",
    "split JSON array",
    "JSONL",
    "NDJSON",
    "chunk JSON",
    "record count",
    "file size",
    "ZIP",
  ],
  relatedTools: [
    "merge-json-files",
    "json-jsonl-converter",
    "jsonl-viewer",
    "json-formatter",
    "csv-splitter",
  ],
})
