import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "flask-conical",
  relatedGroups: ["chemistry"],
  relatedTools: ["chemical-equation-balancer", "chemical-equation-editor"],
  tags: [
    "chemistry",
    "molar mass",
    "molecular weight",
    "g/mol",
    "grams to moles",
    "element composition",
  ],
})
