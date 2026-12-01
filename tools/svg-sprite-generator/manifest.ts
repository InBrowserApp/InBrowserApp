import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "layers",
  tags: ["svg", "sprite", "icon", "symbol", "html"],
  relatedGroups: ["svg-processing"],
  relatedTools: ["svg-viewer", "svg-to-react-converter", "sprite-sheet-tool"],
})
