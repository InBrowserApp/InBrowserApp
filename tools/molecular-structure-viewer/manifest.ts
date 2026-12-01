import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "atom",
  relatedGroups: ["chemistry"],
  relatedTools: ["molar-mass-calculator", "chemical-equation-editor"],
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
