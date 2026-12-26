import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "volume-2",
  tags: [
    "speaker sensitivity",
    "SPL",
    "amplifier power",
    "dB SPL",
    "loudspeaker",
    "listening distance",
    "watts",
    "2.83 V",
    "home theater",
  ],
  relatedTools: [
    "decibel-calculator",
    "headphone-power-calculator",
    "speed-of-sound-calculator",
  ],
})
