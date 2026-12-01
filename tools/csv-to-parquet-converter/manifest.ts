import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  tags: [
    "csv",
    "parquet",
    "apache",
    "converter",
    "data",
    "schema",
    "column types",
    "leading zeros",
    "offline",
  ],
  relatedGroups: ["columnar-data"],
  relatedTools: ["parquet-viewer", "csv-editor"],
})
