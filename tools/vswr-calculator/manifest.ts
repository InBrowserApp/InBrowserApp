import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "radio",
  relatedTools: [
    "dipole-antenna-length-calculator",
    "wavelength-calculator",
    "reactance-calculator",
  ],
  tags: [
    "VSWR calculator",
    "SWR to return loss",
    "S11 dB",
    "reflection coefficient",
    "mismatch loss",
    "reflected power",
    "RF",
    "antenna matching",
    "VNA",
  ],
})
