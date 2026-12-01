import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "flask-conical",
  relatedGroups: ["chemistry"],
  relatedTools: ["chemical-equation-editor"],
  tags: [
    "chemistry",
    "chemical equation",
    "balance chemical equations",
    "stoichiometry",
    "atom count",
    "coefficients",
  ],
})
