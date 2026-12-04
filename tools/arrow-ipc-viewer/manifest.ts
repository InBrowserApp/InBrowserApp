import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "table-2",
  tags: [
    "arrow",
    "arrow ipc",
    "apache arrow",
    "feather",
    "schema",
    "data",
    "table",
  ],
  relatedGroups: ["columnar-data"],
  relatedTools: ["parquet-viewer", "csv-editor"],
})
