import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "music",
  icon: "ear",
  relatedGroups: ["music-practice"],
  relatedTools: [
    "rhythm-dictation",
    "online-piano",
    "note-frequency-calculator",
    "chromatic-tuner",
  ],
  tags: [
    "interval ear training",
    "music intervals",
    "interval identification",
    "relative pitch",
    "melodic intervals",
    "harmonic intervals",
    "ear trainer",
    "music theory",
  ],
})
