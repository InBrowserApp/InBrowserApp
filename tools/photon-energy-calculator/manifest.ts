import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "atom",
  relatedGroups: ["unit-conversion"],
  tags: [
    "photon energy",
    "nm to eV",
    "eV to nm",
    "wavelength to energy",
    "Planck constant",
    "spectroscopic wavenumber",
    "frequency",
    "electronvolt",
    "joules per photon",
    "kJ/mol",
    "spectroscopy",
  ],
  relatedTools: [
    "wavelength-calculator",
    "scientific-notation-converter",
    "ray-optics-simulator",
    "unit-converter",
  ],
})
