import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "guitar",
  tags: ["guitar", "chords", "fingering", "chord chart", "fretboard", "barre"],
  relatedGroups: ["music-practice"],
  relatedTools: ["chromatic-tuner", "metronome"],
})
