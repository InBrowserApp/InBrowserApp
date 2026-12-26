import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "headphones",
  tags: [
    "headphone power calculator",
    "headphone amp",
    "sensitivity converter",
    "dB/mW",
    "dB/V",
    "headphone impedance",
    "DAC",
    "SPL",
    "Vrms",
  ],
  relatedTools: [
    "decibel-calculator",
    "ohms-law-calculator",
    "audio-spectrum-analyzer",
  ],
})
