import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "music",
  secondaryCategories: ["pdf"],
  icon: "piano",
  relatedGroups: ["music-practice"],
  relatedTools: [
    "online-piano",
    "piano-chord-finder",
    "staff-paper-generator",
    "blank-guitar-diagrams",
  ],
  tags: [
    "printable piano keyboard",
    "blank piano keyboard",
    "piano keyboard diagram",
    "piano keys chart",
    "labeled piano keys",
    "note names",
    "piano worksheet",
  ],
})
