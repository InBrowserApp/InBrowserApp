import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "box",
  relatedGroups: ["chemistry"],
  relatedTools: ["periodic-table", "chemical-structure-editor"],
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
