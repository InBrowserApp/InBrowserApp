import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["text"],
  icon: "captions",
  tags: [
    "ass",
    "ssa",
    "substation alpha",
    "subtitle",
    "subtitle preview",
    "libass",
    "fonts",
  ],
  relatedGroups: ["video-subtitles"],
  relatedTools: [
    "subtitle-converter",
    "subtitle-drift-fixer",
    "subtitle-checker",
  ],
})
