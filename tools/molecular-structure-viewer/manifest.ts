import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "atom",
  relatedGroups: ["molecular-structure"],
  relatedTools: [
    "chemical-structure-editor",
    "molar-mass-calculator",
    "crystal-unit-cell-viewer",
  ],
  tags: [
    "SMILES",
    "molecular structure",
    "chemistry",
    "2D molecule",
    "molecule diagram",
    "SVG",
    "PNG",
  ],
})
