import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "volume-2",
  tags: [
    "decibel calculator",
    "add dB",
    "sound pressure level",
    "SPL",
    "background noise",
    "noise level",
    "decibel subtraction",
  ],
  relatedGroups: ["room-acoustics"],
  relatedTools: [
    "speed-of-sound-calculator",
    "audio-spectrum-analyzer",
    "reverberation-time-calculator",
  ],
})
