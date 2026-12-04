import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "database",
  tags: [
    "netcdf",
    "netcdf classic",
    "nc",
    "cdf-1",
    "cdf-2",
    "climate data",
    "dataset",
  ],
  relatedGroups: ["columnar-data"],
  relatedTools: ["hdf5-viewer", "arrow-ipc-viewer"],
})
