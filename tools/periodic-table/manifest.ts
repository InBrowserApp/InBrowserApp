import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "table-2",
  relatedGroups: ["chemistry"],
  relatedTools: ["molar-mass-calculator", "chemical-structure-editor"],
  tags: [
    "periodic table",
    "chemical elements",
    "atomic number",
    "atomic mass",
    "electron configuration",
    "chemistry",
  ],
})
