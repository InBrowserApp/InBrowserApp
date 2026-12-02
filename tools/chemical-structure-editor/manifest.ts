import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "atom",
  relatedGroups: ["chemistry"],
  relatedTools: ["molecular-structure-viewer", "chemical-equation-editor"],
  tags: [
    "chemistry",
    "2D molecule",
    "draw chemical structure",
    "molecular diagram",
    "atoms",
    "bonds",
    "Molfile",
    "SVG",
  ],
})
