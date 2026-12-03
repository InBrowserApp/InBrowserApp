import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["text"],
  icon: "list-music",
  relatedGroups: ["podcast-publishing"],
  relatedTools: ["audio-to-text", "audio-trimmer-merger", "text-line-sorter"],
  tags: [
    "podcast",
    "chapter",
    "timestamp",
    "show notes",
    "podcasting 2.0",
    "apple podcasts",
    "spotify",
    "json",
  ],
})
