import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "layers",
  tags: [
    "lithophane",
    "photo",
    "image",
    "stl",
    "3d printing",
    "backlit",
    "light panel",
  ],
  relatedGroups: ["stl-printing"],
  relatedTools: ["stl-viewer", "stl-to-3mf-converter"],
})
