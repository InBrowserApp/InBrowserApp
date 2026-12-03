import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "flask-conical",
  relatedGroups: ["chemical-equations"],
  relatedTools: [
    "solution-concentration-calculator",
    "chemical-equation-balancer",
    "periodic-table",
  ],
  tags: [
    "chemistry",
    "molar mass",
    "molecular weight",
    "g/mol",
    "grams to moles",
    "element composition",
  ],
})
