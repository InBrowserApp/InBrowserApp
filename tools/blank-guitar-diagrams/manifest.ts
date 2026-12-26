import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  secondaryCategories: ["pdf"],
  icon: "guitar",
  relatedGroups: ["music-practice"],
  relatedTools: [
    "guitar-chord-finder",
    "guitar-scale-finder",
    "staff-paper-generator",
    "guitar-tab-editor",
  ],
  tags: [
    "blank guitar chord chart",
    "printable fretboard",
    "chord boxes",
    "guitar neck diagram",
    "left handed guitar",
    "fingering chart",
  ],
})
