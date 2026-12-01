import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "layers",
  tags: [
    "3mf",
    "merge 3mf",
    "split 3mf",
    "assembly",
    "parts",
    "3d printing",
    "build plate",
  ],
  relatedTools: ["3mf-viewer", "stl-to-3mf-converter", "3mf-to-stl-converter"],
})
