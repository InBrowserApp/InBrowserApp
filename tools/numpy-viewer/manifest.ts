import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "table-2",
  tags: [
    "numpy",
    "npy",
    "npz",
    "ndarray",
    "matrix",
    "array",
    "shape",
    "dtype",
    "python",
  ],
  relatedGroups: ["file-inspection"],
  relatedTools: ["safetensors-viewer", "xlsx-viewer", "hex-editor"],
})
