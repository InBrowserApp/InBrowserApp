import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "box",
  relatedGroups: ["crystallography"],
  relatedTools: ["xrd-pattern-annotator", "molecular-structure-viewer"],
  tags: [
    "crystal structure",
    "unit cell",
    "crystal lattice",
    "cubic lattice",
    "BCC FCC",
    "diamond cubic",
    "sodium chloride",
    "coordination number",
  ],
})
