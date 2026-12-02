import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "list-music",
  tags: [
    "chord progression",
    "songwriting",
    "chords",
    "harmony",
    "transposition",
    "midi",
    "roman numerals",
  ],
  relatedGroups: ["music-practice", "music-notation"],
  relatedTools: [
    "guitar-chord-finder",
    "online-piano",
    "midi-player",
    "sheet-music-editor",
  ],
})
