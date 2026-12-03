import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math", "text"],
  icon: "flask-conical",
  tags: [
    "chemistry",
    "chemical-formula",
    "chemical-equation",
    "reaction",
    "mhchem",
    "latex",
    "svg",
  ],
  relatedGroups: ["chemical-equations", "math-notation"],
  relatedTools: [
    "chemical-equation-balancer",
    "latex-previewer",
    "svg-to-image-converter",
  ],
})
