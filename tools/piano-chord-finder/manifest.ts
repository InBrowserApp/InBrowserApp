import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "music",
  icon: "piano",
  relatedGroups: ["music-practice"],
  relatedTools: [
    "online-piano",
    "circle-of-fifths",
    "chord-progression-builder",
    "guitar-chord-finder",
  ],
  tags: [
    "piano chords",
    "piano chord chart",
    "chord finder",
    "keyboard chords",
    "chord inversions",
    "triads",
    "seventh chords",
    "arpeggio",
  ],
})
