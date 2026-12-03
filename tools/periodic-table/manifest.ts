import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "table-2",
  relatedGroups: ["atomic-properties"],
  relatedTools: ["molar-mass-calculator"],
  tags: [
    "periodic table",
    "chemical elements",
    "atomic number",
    "atomic mass",
    "electron configuration",
    "chemistry",
  ],
})
