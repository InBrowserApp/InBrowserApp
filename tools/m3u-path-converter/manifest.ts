import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["text"],
  icon: "list-music",
  tags: [
    "M3U path converter",
    "M3U8 playlist",
    "fix playlist paths",
    "relative paths",
    "Windows to Linux",
    "playlist migration",
    "extended M3U",
    "folder prefix",
    "backslash",
  ],
  relatedTools: [
    "audio-file-player",
    "file-list-generator",
    "text-encoding-converter",
    "find-and-replace-text",
  ],
})
