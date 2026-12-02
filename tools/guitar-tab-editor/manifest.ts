import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "guitar",
  tags: [
    "guitar tab",
    "tablature",
    "riff",
    "fret",
    "songwriting",
    "six strings",
  ],
  relatedGroups: ["music-practice", "music-notation"],
  relatedTools: ["guitar-chord-finder", "chromatic-tuner", "metronome"],
})
