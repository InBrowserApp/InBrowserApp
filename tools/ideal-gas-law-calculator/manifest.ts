import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "gauge",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "molar-mass-calculator",
    "density-calculator",
    "unit-converter",
  ],
  tags: [
    "ideal gas law calculator",
    "PV = nRT",
    "gas constant",
    "absolute pressure",
    "gas volume",
    "moles of gas",
    "kelvin",
    "molar volume",
    "thermodynamics",
    "chemistry",
  ],
})
