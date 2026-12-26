import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "radio",
  relatedTools: [
    "wavelength-calculator",
    "awg-wire-size-converter",
    "unit-converter",
  ],
  tags: [
    "dipole calculator",
    "half-wave antenna",
    "ham radio",
    "wire length",
    "resonant frequency",
    "dipole tuning",
    "MHz",
    "antenna legs",
  ],
})
