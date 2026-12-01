import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "arrow-left-right",
  tags: [
    "guitar",
    "capo",
    "chords",
    "transpose",
    "chord shapes",
    "slash chords",
  ],
  relatedGroups: ["music-practice"],
  relatedTools: ["guitar-chord-finder", "chromatic-tuner"],
})
