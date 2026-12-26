import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "volume-2",
  tags: [
    "subwoofer wiring calculator",
    "speaker impedance",
    "wiring diagram",
    "dual voice coil",
    "SVC",
    "DVC",
    "ohm load",
    "mono amplifier",
    "series parallel",
    "car audio",
  ],
  relatedGroups: ["speaker-wiring"],
  relatedTools: [
    "ohms-law-calculator",
    "dc-circuit-lab",
    "decibel-calculator",
    "awg-wire-size-converter",
  ],
})
