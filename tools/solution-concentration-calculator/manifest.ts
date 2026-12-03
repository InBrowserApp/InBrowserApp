import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "flask-conical",
  relatedGroups: ["chemical-solutions"],
  relatedTools: ["molar-mass-calculator"],
  tags: [
    "solution concentration",
    "dilution",
    "molarity",
    "C1V1 C2V2",
    "stock solution",
    "solute mass",
  ],
})
