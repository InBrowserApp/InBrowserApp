import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "flask-conical",
  relatedGroups: ["chemistry"],
  relatedTools: ["molar-mass-calculator", "unit-converter"],
  tags: [
    "solution concentration",
    "dilution",
    "molarity",
    "C1V1 C2V2",
    "stock solution",
    "solute mass",
  ],
})
