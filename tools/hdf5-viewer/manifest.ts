import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "database",
  tags: [
    "hdf5",
    "h5",
    "hdf",
    "dataset",
    "attributes",
    "array",
    "scientific data",
  ],
  relatedGroups: ["columnar-data"],
  relatedTools: ["arrow-ipc-viewer", "parquet-viewer"],
})
