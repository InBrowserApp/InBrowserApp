import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "guitar",
  tags: [
    "guitar",
    "scales",
    "fretboard",
    "pentatonic",
    "blues",
    "scale degrees",
  ],
  relatedGroups: ["music-practice"],
  relatedTools: ["guitar-chord-finder", "circle-of-fifths", "metronome"],
})
