import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "table-2",
  tags: [
    "parquet",
    "apache",
    "schema",
    "data",
    "table",
    "csv",
    "json",
    "viewer",
    "export",
    "offline",
  ],
  relatedGroups: ["columnar-data"],
  relatedTools: ["csv-to-parquet-converter", "csv-editor"],
})
