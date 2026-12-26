import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "flask-conical",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "water-boiling-point-calculator",
    "unit-converter",
    "ideal-gas-law-calculator",
    "molar-mass-calculator",
  ],
  tags: [
    "specific heat capacity",
    "specific heat calculator",
    "calorimetry",
    "Q = mcΔT",
    "thermal energy",
    "heat transfer",
    "temperature change",
    "heat absorbed",
    "heat released",
  ],
})
