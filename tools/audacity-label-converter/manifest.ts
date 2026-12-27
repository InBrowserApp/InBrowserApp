import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["text"],
  icon: "bookmark",
  relatedGroups: ["podcast-publishing"],
  relatedTools: [
    "podcast-chapter-generator",
    "audio-trimmer-merger",
    "timecode-calculator",
    "subtitle-converter",
  ],
  tags: [
    "Audacity labels",
    "label track",
    "Audacity to timestamps",
    "YouTube chapters",
    "timestamp to Audacity",
    "region labels",
    "audio markers",
  ],
})
