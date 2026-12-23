import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["audio"],
  relatedGroups: ["room-acoustics"],
  icon: "audio-lines",
  relatedTools: [
    "wavelength-calculator",
    "room-mode-calculator",
    "reverberation-time-calculator",
    "speed-distance-time-calculator",
  ],
  tags: [
    "speed of sound in air",
    "sound velocity",
    "air temperature",
    "speaker delay",
    "time of flight",
    "sound travel time",
    "distance to milliseconds",
    "acoustics",
  ],
})
