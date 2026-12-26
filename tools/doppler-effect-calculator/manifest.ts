import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["audio"],
  relatedTools: [
    "speed-of-sound-calculator",
    "wavelength-calculator",
    "note-frequency-calculator",
    "speed-distance-time-calculator",
  ],
  icon: "audio-lines",
  tags: [
    "Doppler effect",
    "Doppler shift",
    "sound waves",
    "observed frequency",
    "apparent frequency",
    "moving source",
    "moving observer",
    "acoustics",
    "siren",
    "frequency shift",
  ],
})
