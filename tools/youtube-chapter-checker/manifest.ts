import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "list-ordered",
  relatedTools: [
    "podcast-chapter-generator",
    "subtitle-checker",
    "video-trimmer",
    "timecode-calculator",
  ],
  tags: [
    "YouTube chapters",
    "timestamp validator",
    "video description",
    "chapter markers",
    "shift timestamps",
    "YouTube chapter formatter",
  ],
})
