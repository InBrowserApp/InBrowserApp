import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "music",
  icon: "disc",
  relatedGroups: ["music-practice"],
  relatedTools: [
    "chord-progression-builder",
    "online-piano",
    "interval-ear-training",
    "staff-paper-generator",
  ],
  tags: [
    "circle of fifths",
    "circle of fourths",
    "key signatures",
    "relative minor",
    "major scales",
    "natural minor scales",
    "music theory",
    "diatonic chords",
    "sharps and flats",
  ],
})
