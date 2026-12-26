import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "audio-lines",
  relatedTools: [
    "headphone-power-calculator",
    "ohms-law-calculator",
    "audio-test-signal-generator",
    "decibel-calculator",
  ],
  tags: [
    "dBu to volts",
    "dBV to volts",
    "Vrms",
    "Vpp",
    "peak to peak voltage",
    "line level",
    "audio interface",
    "RMS voltage",
    "sine wave",
  ],
})
